#!/usr/bin/env node

const crypto = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const OPTIMIZE_DIRS = ['public/images', 'public/uploads'];
const VERIFY_DIRS = ['public', 'src'];
const MIN_SIZE = 5 * 1024 * 1024;
const MAX_DEPLOYED_SIZE = 25 * 1024 * 1024;
const TARGET_SIZE = 3 * 1024 * 1024;
const EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const BACKUP_ROOT = path.resolve(
  ROOT,
  '..',
  `${path.basename(ROOT)}-image-optimization-backups`,
);
const MANIFEST_PATH = path.join(BACKUP_ROOT, 'manifest.json');
const RUN_ID = new Date().toISOString().replace(/[:.]/g, '-');
const RUN_DIR = path.join(BACKUP_ROOT, 'runs', RUN_ID);

function hash(data) {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function formatBytes(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`;
}

function csvCell(value) {
  return `"${String(value).replaceAll('"', '""')}"`;
}

async function hasSameAlpha(input, output) {
  const [inputAlpha, outputAlpha] = await Promise.all([
    sharp(input).ensureAlpha().extractChannel(3).raw().toBuffer(),
    sharp(output).ensureAlpha().extractChannel(3).raw().toBuffer(),
  ]);
  return inputAlpha.equals(outputAlpha);
}

async function loadManifest() {
  try {
    return JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return { version: 1, files: {} };
    throw error;
  }
}

async function writeManifest(manifest) {
  const tempPath = `${MANIFEST_PATH}.${process.pid}.tmp`;
  await fs.writeFile(tempPath, `${JSON.stringify(manifest, null, 2)}\n`);
  await fs.rename(tempPath, MANIFEST_PATH);
}

async function walkImages(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkImages(absolutePath)));
    } else if (entry.isFile() && EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      files.push(absolutePath);
    }
  }

  return files;
}

async function encodeImage(filePath, extension, metadata) {
  const animated = (metadata.pages ?? 1) > 1;
  const qualitySteps =
    extension === '.png' && metadata.hasAlpha
      ? [100]
      : animated
        ? [82, 74]
        : [86, 82, 78, 74, 70, 66];
  let smallest;

  for (const quality of qualitySteps) {
    let pipeline = sharp(filePath, animated ? { animated: true } : undefined)
      .rotate()
      .withMetadata();

    if (extension === '.jpg' || extension === '.jpeg') {
      pipeline = pipeline.jpeg({ quality, mozjpeg: true });
    } else if (extension === '.png') {
      pipeline = pipeline.png({
        adaptiveFiltering: true,
        compressionLevel: 9,
        dither: metadata.hasAlpha ? 0 : 0.5,
        effort: 10,
        palette: true,
        quality,
      });
    } else {
      pipeline = pipeline.webp({
        alphaQuality: 100,
        delay: animated ? metadata.delay : undefined,
        effort: animated ? 3 : 6,
        exact: true,
        loop: animated ? metadata.loop : undefined,
        quality,
      });
    }

    const output = await pipeline.toBuffer();
    const outputMetadata = await sharp(
      output,
      animated ? { animated: true } : undefined,
    ).metadata();
    const alphaPreserved =
      !metadata.hasAlpha ||
      (extension === '.png'
        ? await hasSameAlpha(filePath, output)
        : outputMetadata.hasAlpha);
    if (
      outputMetadata.width !== metadata.width ||
      outputMetadata.height !== metadata.height ||
      !alphaPreserved ||
      (animated && outputMetadata.pages !== metadata.pages)
    ) {
      throw new Error(`Image properties were not preserved while encoding ${filePath}`);
    }
    if (!smallest || output.length < smallest.length) smallest = output;
    if (output.length <= TARGET_SIZE) return output;
  }

  return smallest;
}

async function verifyDeployableImages() {
  const oversized = [];
  for (const directory of VERIFY_DIRS) {
    const files = await walkImages(path.join(ROOT, directory));
    for (const file of files) {
      const { size } = await fs.stat(file);
      if (size > MAX_DEPLOYED_SIZE) {
        oversized.push({ file: path.relative(ROOT, file), size });
      }
    }
  }
  return oversized;
}

async function main() {
  if (BACKUP_ROOT.startsWith(`${ROOT}${path.sep}`)) {
    throw new Error('The backup directory must be outside the repository.');
  }

  const manifest = await loadManifest();
  await fs.mkdir(RUN_DIR, { recursive: true });

  for (const relativeDirectory of OPTIMIZE_DIRS) {
    const directory = path.join(ROOT, relativeDirectory);
    for (const file of await walkImages(directory)) {
      const relativePath = path.relative(ROOT, file);
      const original = await fs.readFile(file);
      if (original.length <= MIN_SIZE) continue;

      const originalHash = hash(original);
      const previous = manifest.files[relativePath];
      if (previous?.optimizedSha256 === originalHash) {
        continue;
      }

      const backupRelativePath = path.join('originals', relativePath);
      const backupPath = path.join(RUN_DIR, backupRelativePath);
      await fs.mkdir(path.dirname(backupPath), { recursive: true });
      await fs.copyFile(file, backupPath, fs.constants.COPYFILE_EXCL);

      const extension = path.extname(file).toLowerCase();
      const metadata = await sharp(file, { animated: true }).metadata();
      const optimized = await encodeImage(file, extension, metadata);
      const improved = optimized.length < original.length;
      if (improved) {
        const tempPath = path.join(
          path.dirname(file),
          `.${path.basename(file)}.${process.pid}.tmp${extension}`,
        );
        try {
          await fs.writeFile(tempPath, optimized);
          await fs.rename(tempPath, file);
        } finally {
          await fs.rm(tempPath, { force: true });
        }
      }

      const current = improved ? optimized : original;
      const currentHash = hash(current);
      manifest.files[relativePath] = {
        backup: path.relative(BACKUP_ROOT, backupPath),
        optimizedAt: new Date().toISOString(),
        optimizedBytes: current.length,
        optimizedSha256: currentHash,
        originalBytes: original.length,
        status: improved ? 'optimized' : 'unchanged-no-smaller-output',
      };
      await writeManifest(manifest);

      console.log(
        `${improved ? 'Optimized' : 'Unchanged'} ${relativePath}: ` +
          `${formatBytes(original.length)} -> ${formatBytes(current.length)}`,
      );
    }
  }

  const reportRows = [];
  for (const [filename, entry] of Object.entries(manifest.files)) {
    if (!OPTIMIZE_DIRS.some(directory => filename.startsWith(`${directory}${path.sep}`))) {
      continue;
    }

    const file = path.join(ROOT, filename);
    let current;
    try {
      current = await fs.readFile(file);
    } catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }
    if (hash(current) !== entry.optimizedSha256) continue;

    reportRows.push({
      filename,
      originalBytes: entry.originalBytes,
      optimizedBytes: current.length,
      status:
        entry.status ??
        (entry.originalBytes === current.length
          ? 'unchanged-no-smaller-output'
          : 'optimized'),
    });
  }

  const report = [
    'filename,original_size_bytes,optimized_size_bytes,saved_bytes,status',
    ...reportRows.map(row =>
      [
        csvCell(row.filename),
        row.originalBytes,
        row.optimizedBytes,
        row.originalBytes - row.optimizedBytes,
        row.status,
      ].join(','),
    ),
  ].join('\n');
  const reportPath = path.join(RUN_DIR, 'report.csv');
  await fs.writeFile(reportPath, `${report}\n`);

  const totalSaved = reportRows.reduce(
    (sum, row) => sum + row.originalBytes - row.optimizedBytes,
    0,
  );
  console.log(`\nReport: ${reportPath}`);
  console.log(`Total space saved: ${formatBytes(totalSaved)}`);

  const oversized = await verifyDeployableImages();
  if (oversized.length > 0) {
    console.error('\nImages still above the 25 MiB deployment limit:');
    for (const file of oversized) {
      console.error(`- ${file.file}: ${formatBytes(file.size)}`);
    }
    process.exitCode = 1;
  } else {
    console.log('Verification passed: no source image exceeds 25 MiB.');
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
