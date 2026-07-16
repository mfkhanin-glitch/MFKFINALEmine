import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import { supabase } from '@/lib/supabase/client';
import fs from 'fs';
import path from 'path';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const folder = (formData.get('folder') as string) || 'mfk-products';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const ext = file.name ? path.extname(file.name) || '.jpg' : '.jpg';
    const filename = `${Date.now()}-${Math.round(Math.random() * 1E9)}${ext}`;

    // 1. Try Supabase Storage if configured
    if (supabase) {
      try {
        const bucketName = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET || 'uploads';
        const { data, error } = await supabase.storage
          .from(bucketName)
          .upload(filename, buffer, {
            contentType: file.type || 'image/jpeg',
            upsert: true
          });

        if (!error && data) {
          const { data: publicUrlData } = supabase.storage
            .from(bucketName)
            .getPublicUrl(filename);
          return NextResponse.json({ url: publicUrlData.publicUrl });
        } else {
          console.warn("Supabase upload returned error, trying fallbacks:", error);
        }
      } catch (supaErr) {
        console.warn("Supabase upload exception:", supaErr);
      }
    }

    // 2. Try Cloudinary if configured
    if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
      try {
        const base64 = buffer.toString('base64');
        const dataUri = `data:${file.type};base64,${base64}`;
        const isVideo = file.type.startsWith('video/');
        const uploadOptions: any = {
          folder,
          resource_type: 'auto',
        };

        if (!isVideo) {
          uploadOptions.transformation = [
            { width: 1200, crop: 'limit' },
            { quality: 'auto:good' },
            { fetch_format: 'auto' },
          ];
        }

        const result = await cloudinary.uploader.upload(dataUri, uploadOptions);
        return NextResponse.json({ url: result.secure_url });
      } catch (cloudErr) {
        console.warn("Cloudinary upload failed, falling back to local/Base64 storage:", cloudErr);
      }
    }

    // 3. Try Local Filesystem (works on localhost/persistent servers)
    try {
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }
      const filePath = path.join(uploadsDir, filename);
      fs.writeFileSync(filePath, buffer);
      return NextResponse.json({ url: `/uploads/${filename}` });
    } catch (fsError: any) {
      // 4. Serverless / Read-Only Filesystem (Vercel EROFS fallback)
      // If local filesystem writes are blocked on Vercel and no Supabase/Cloudinary keys are provided yet,
      // return Base64 data URL directly so image uploading never fails on mfkhaninternational.com
      console.warn("Local filesystem write failed (serverless read-only mode). Using Base64 fallback:", fsError?.message);
      const base64 = buffer.toString('base64');
      const dataUri = `data:${file.type || 'image/jpeg'};base64,${base64}`;
      return NextResponse.json({ url: dataUri });
    }
  } catch (error: any) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: error?.message || 'Upload failed' },
      { status: 500 }
    );
  }
}
