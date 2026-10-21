interface LogoContours { width: number; height: number; rings: number[][] }
interface LogoAssets { contours: LogoContours; image: HTMLImageElement }

let assets: Promise<LogoAssets> | undefined;
function loadAssets() {
  return assets ??= Promise.all([
    fetch('/brand/mfk-logo-contours-v1.json').then(response => {
      if (!response.ok) throw new Error('Logo geometry unavailable');
      return response.json() as Promise<LogoContours>;
    }),
    new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = '/images/mfk-logo-transparent.png';
    }),
  ]).then(([contours, image]) => ({ contours, image })).catch(error => { assets = undefined; throw error; });
}

const VERTEX = `
  attribute vec3 aPosition;
  attribute vec3 aNormal;
  attribute vec2 aUv;
  attribute float aSide;
  uniform vec2 uRotation;
  uniform float uAspect;
  uniform float uScale;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying float vSide;
  vec3 rotate(vec3 p) {
    float cy = cos(uRotation.x), sy = sin(uRotation.x);
    float cx = cos(uRotation.y), sx = sin(uRotation.y);
    vec3 yaw = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
    return vec3(yaw.x, yaw.y * cx - yaw.z * sx, yaw.y * sx + yaw.z * cx);
  }
  void main() {
    vec3 p = rotate(aPosition);
    float distance = 4.5 - p.z;
    gl_Position = vec4(p.x * 4.5 * uScale, p.y * 4.5 * uAspect * uScale, distance * 9.0 / 7.0 - 16.0 / 7.0, distance);
    vNormal = rotate(aNormal);
    vPosition = p;
    vUv = aUv;
    vSide = aSide;
  }
`;

const FRAGMENT = `
  precision mediump float;
  uniform sampler2D uImage;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying float vSide;
  void main() {
    vec3 normal = normalize(vNormal);
    vec3 light = normalize(vec3(-0.4, 0.65, 1.0));
    vec3 view = normalize(vec3(0.0, 0.0, 4.5) - vPosition);
    float diffuse = max(dot(normal, light), 0.0);
    float specular = pow(max(dot(reflect(-light, normal), view), 0.0), 34.0);
    if (vSide > 0.5) {
      vec3 gold = mix(vec3(0.25, 0.15, 0.045), vec3(0.78, 0.59, 0.27), diffuse);
      gold += specular * vec3(0.85, 0.73, 0.43);
      gl_FragColor = vec4(gold, 1.0);
    } else {
      vec4 art = texture2D(uImage, vUv);
      if (art.a < 0.35) discard;
      float band = step(0.343, vUv.y) * step(vUv.y, 0.423);
      float sweep = exp(-pow((vUv.x - (fract(uTime / 2.6) * 1.3 - 0.15)) * 19.0, 2.0));
      vec3 color = art.rgb * (0.86 + diffuse * 0.18) + specular * vec3(0.12, 0.1, 0.065);
      color += band * sweep * vec3(0.27, 0.22, 0.12);
      gl_FragColor = vec4(color, art.a);
    }
  }
`;

function buildGeometry({ width, height, rings }: LogoContours) {
  const vertices: number[] = [];
  const halfDepth = .048;
  const halfHeight = height / width;
  function vertex(x: number, y: number, z: number, nx: number, ny: number, nz: number, side: number) {
    vertices.push(x, y, z, nx, ny, nz, (x + 1) / 2, (y / halfHeight + 1) / 2, side);
  }
  for (const ring of rings) {
    for (let index = 0; index < ring.length; index += 2) {
      const next = (index + 2) % ring.length;
      const ax = ring[index] / width * 2 - 1, ay = (height / 2 - ring[index + 1]) / width * 2;
      const bx = ring[next] / width * 2 - 1, by = (height / 2 - ring[next + 1]) / width * 2;
      const length = Math.hypot(bx - ax, by - ay);
      if (!length) continue;
      const nx = (by - ay) / length, ny = -(bx - ax) / length;
      for (const [x, y, z] of [[ax, ay, -halfDepth], [bx, by, -halfDepth], [bx, by, halfDepth],
        [ax, ay, -halfDepth], [bx, by, halfDepth], [ax, ay, halfDepth]]) vertex(x, y, z, nx, ny, 0, 1);
    }
  }
  // Alpha-tested original artwork forms both faces, including every letter hole.
  // Real contour walls connect them, so side views show solid gold depth.
  for (const direction of [-1, 1]) {
    for (const [x, y] of [[-1, -halfHeight], [1, -halfHeight], [1, halfHeight],
      [-1, -halfHeight], [1, halfHeight], [-1, halfHeight]]) vertex(x, y, direction * halfDepth, 0, 0, direction, 0);
  }
  return new Float32Array(vertices);
}

export async function createInteractiveBrandLogo(stage: HTMLElement, canvas: HTMLCanvasElement, signal: AbortSignal) {
  const { contours, image } = await loadAssets();
  if (signal.aborted) return;
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!gl) return;
  const geometry = buildGeometry(contours);
  const control = stage.closest<HTMLElement>('button, a') ?? stage;
  const originalDraggable = control.getAttribute('draggable');
  let program: WebGLProgram | null = null, buffer: WebGLBuffer | null = null, texture: WebGLTexture | null = null;
  let uniforms: Record<string, WebGLUniformLocation | null> = {};
  let width = 0, height = 0, frame = 0, previous = 0, elapsed = 0;
  let visible = false, disposed = false, lost = false;
  let yaw = 0, pitch = 0, velocityX = 0, velocityY = 0, targetYaw = 0, impulseUntil = 0;
  let motion: 'idle' | 'held' | 'impulse' | 'returning' = 'idle';
  let pointer: number | null = null, pointerX = 0, pointerY = 0, pointerTime = 0, originX = 0, originY = 0;
  let dragged = false, suppressClickUntil = 0;
  const clampPitch = (value: number) => Math.max(-.85, Math.min(.85, value));

  function releaseResources() {
    gl!.deleteBuffer(buffer); gl!.deleteTexture(texture); gl!.deleteProgram(program);
    buffer = texture = program = null;
  }

  function initialize() {
    function shader(type: number, source: string) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, source); gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(shader); throw new Error('Logo shader unavailable');
      }
      return shader;
    }
    const vertex = shader(gl!.VERTEX_SHADER, VERTEX), fragment = shader(gl!.FRAGMENT_SHADER, FRAGMENT);
    program = gl!.createProgram()!;
    gl!.attachShader(program, vertex); gl!.attachShader(program, fragment); gl!.linkProgram(program);
    gl!.deleteShader(vertex); gl!.deleteShader(fragment);
    if (!gl!.getProgramParameter(program, gl!.LINK_STATUS)) throw new Error('Logo renderer unavailable');
    gl!.useProgram(program);
    buffer = gl!.createBuffer(); gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer); gl!.bufferData(gl!.ARRAY_BUFFER, geometry, gl!.STATIC_DRAW);
    for (const [name, size, offset] of [['aPosition', 3, 0], ['aNormal', 3, 3], ['aUv', 2, 6], ['aSide', 1, 8]] as const) {
      const attribute = gl!.getAttribLocation(program, name);
      gl!.enableVertexAttribArray(attribute); gl!.vertexAttribPointer(attribute, size, gl!.FLOAT, false, 36, offset * 4);
    }
    texture = gl!.createTexture(); gl!.activeTexture(gl!.TEXTURE0); gl!.bindTexture(gl!.TEXTURE_2D, texture);
    gl!.pixelStorei(gl!.UNPACK_FLIP_Y_WEBGL, 1);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, image);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
    uniforms = Object.fromEntries(['uRotation', 'uAspect', 'uScale', 'uImage', 'uTime'].map(name => [name, gl!.getUniformLocation(program!, name)]));
    gl!.uniform1i(uniforms.uImage, 0);
    gl!.enable(gl!.DEPTH_TEST); gl!.enable(gl!.BLEND);
    gl!.blendFuncSeparate(gl!.SRC_ALPHA, gl!.ONE_MINUS_SRC_ALPHA, gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);
    gl!.clearColor(0, 0, 0, 0);
  }

  function setMotion(next: typeof motion) {
    motion = next;
    if (stage.dataset.brandMotion !== next) stage.dataset.brandMotion = next;
  }
  function returnToFront(coast = 0) {
    impulseUntil = elapsed + coast;
    targetYaw = Math.round(yaw / (2 * Math.PI)) * 2 * Math.PI;
    setMotion(coast ? 'impulse' : 'returning');
    schedule();
  }
  function kick() {
    const direction = Math.random() * Math.PI * 2;
    velocityX = (Math.cos(direction) < 0 ? -1 : 1) * (72 + Math.random() * 48);
    velocityY = Math.sin(direction) * (12 + Math.random() * 10);
    stage.dataset.brandInteracted = 'true';
    returnToFront(.46);
  }
  function resetPose() {
    yaw = pitch = velocityX = velocityY = targetYaw = 0;
    setMotion('idle');
  }
  function advanceMotion(delta: number) {
    // Small physics steps make the same impulse and spring behave consistently
    // on 60 Hz, high-refresh displays, and slower frames.
    let remaining = delta;
    while (remaining > 0 && pointer === null && motion !== 'idle' && motion !== 'held') {
      const step = Math.min(remaining, 1 / 120);
      if (motion === 'impulse' && elapsed - remaining >= impulseUntil) {
        targetYaw = Math.round(yaw / (2 * Math.PI)) * 2 * Math.PI;
        setMotion('returning');
      }
      if (motion === 'returning') {
        velocityX += ((targetYaw - yaw) * 70 - velocityX * 14) * step;
        velocityY += (-pitch * 70 - velocityY * 14) * step;
      } else {
        velocityX *= Math.exp(-1.6 * step);
        velocityY *= Math.exp(-1.6 * step);
      }
      yaw += velocityX * step;
      const nextPitch = pitch + velocityY * step;
      pitch = clampPitch(nextPitch);
      if (pitch !== nextPitch) velocityY *= -.3;
      remaining -= step;
    }
    if (motion === 'returning' && Math.abs(targetYaw - yaw) < .001 && Math.abs(pitch) < .001
      && Math.abs(velocityX) < .008 && Math.abs(velocityY) < .008) resetPose();
  }

  function draw(now: number) {
    frame = 0;
    if (disposed || lost || !visible || document.hidden || !width || !height) { previous = 0; return; }
    const delta = previous ? Math.min(.05, (now - previous) / 1000) : 0;
    previous = now; elapsed += delta;
    advanceMotion(delta);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    gl!.uniform2f(uniforms.uRotation, yaw, pitch);
    // A larger, square drawing surface leaves room for rotation. The model's
    // scale stays fixed instead of shrinking to fit the short header rectangle.
    gl!.uniform1f(uniforms.uAspect, 1);
    gl!.uniform1f(uniforms.uScale, (4.5 - .048) / (4.5 * 1.25));
    gl!.uniform1f(uniforms.uTime, elapsed);
    gl!.drawArrays(gl!.TRIANGLES, 0, geometry.length / 9);
    if (stage.dataset.brandReady !== 'true') stage.dataset.brandReady = 'true';
    frame = requestAnimationFrame(draw);
  }

  function schedule() { if (!disposed && !lost && visible && !document.hidden && !frame) frame = requestAnimationFrame(draw); }
  function resize() {
    width = stage.clientWidth; height = stage.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.max(1, Math.round(width * 1.25 * ratio));
    schedule();
  }
  function activity() {
    stage.dataset.brandPlaying = String(visible && !document.hidden && !lost);
    if (!visible || document.hidden || lost) {
      cancelAnimationFrame(frame); frame = previous = 0;
      if (pointer === null) resetPose();
    }
    else schedule();
  }
  function ancestorAnimationEnded(event: AnimationEvent) {
    if (!(event.target instanceof Element) || !event.target.contains(stage)) return;
    // Composited drawer entrances can leave Chrome's intersection state at the
    // offscreen starting position. Recheck when an ancestor finishes moving.
    const bounds = stage.getBoundingClientRect();
    visible = bounds.width > 0 && bounds.height > 0 && bounds.right > 0 && bounds.bottom > 0
      && bounds.left < innerWidth && bounds.top < innerHeight;
    activity();
  }
  function pointerDown(event: PointerEvent) {
    if (lost || !event.isPrimary || event.button !== 0 || pointer !== null) return;
    pointer = event.pointerId; dragged = false; suppressClickUntil = 0;
    pointerX = originX = event.clientX; pointerY = originY = event.clientY; pointerTime = event.timeStamp;
    velocityX = velocityY = 0; setMotion('held');
    stage.setPointerCapture(event.pointerId);
    stage.dataset.dragging = 'true'; control.focus({ preventScroll: true }); schedule();
  }
  function pointerMove(event: PointerEvent) {
    if (pointer !== event.pointerId) return;
    if (Math.hypot(event.clientX - originX, event.clientY - originY) > 5) dragged = true;
    if (!dragged) return;
    const dx = (event.clientX - pointerX) / Math.max(100, width) * 8.2;
    const dy = (event.clientY - pointerY) / Math.max(100, width) * 4.2;
    const delta = Math.max(.008, (event.timeStamp - pointerTime) / 1000);
    yaw += dx; pitch = clampPitch(pitch + dy);
    velocityX = Math.max(-12, Math.min(12, dx / delta)); velocityY = Math.max(-6, Math.min(6, dy / delta));
    pointerX = event.clientX; pointerY = event.clientY; pointerTime = event.timeStamp;
    stage.dataset.brandInteracted = 'true';
  }
  function pointerEnd(event: PointerEvent) {
    if (pointer !== event.pointerId) return;
    pointer = null;
    if (dragged) suppressClickUntil = performance.now() + 450;
    if (event.type !== 'pointerup' || event.timeStamp - pointerTime > 100) velocityX = velocityY = 0;
    delete stage.dataset.dragging;
    if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    returnToFront(dragged && event.type === 'pointerup' ? .12 : 0);
  }
  function click(event: MouseEvent) {
    if (lost) return;
    event.preventDefault(); event.stopPropagation();
    if (performance.now() < suppressClickUntil) { suppressClickUntil = 0; return; }
    kick();
  }
  function preventNativeDrag(event: DragEvent) { event.preventDefault(); }
  function keyDown(event: KeyboardEvent) {
    if (lost || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'Escape'].includes(event.key)) return;
    if (event.key === 'Escape' && stage.closest('[role="dialog"]')) return;
    event.preventDefault(); velocityX = velocityY = 0;
    const step = event.shiftKey ? .5 : .22;
    if (event.key === 'ArrowLeft') yaw -= step;
    if (event.key === 'ArrowRight') yaw += step;
    if (event.key === 'ArrowUp') pitch = clampPitch(pitch - step);
    if (event.key === 'ArrowDown') pitch = clampPitch(pitch + step);
    stage.dataset.brandInteracted = 'true';
    returnToFront(['Home', 'Escape'].includes(event.key) ? 0 : .18);
  }
  function contextLost(event: Event) { event.preventDefault(); lost = true; delete stage.dataset.brandReady; activity(); }
  function contextRestored() {
    if (disposed) return;
    try { initialize(); lost = false; resize(); activity(); } catch { delete stage.dataset.brandReady; }
  }

  try { initialize(); } catch (error) {
    releaseResources(); gl.getExtension('WEBGL_lose_context')?.loseContext(); throw error;
  }
  control.setAttribute('draggable', 'false');
  setMotion('idle');
  const resizeObserver = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; activity(); });
  resizeObserver.observe(stage); visibility.observe(stage); resize();
  stage.addEventListener('pointerdown', pointerDown);
  stage.addEventListener('pointermove', pointerMove);
  stage.addEventListener('pointerup', pointerEnd);
  stage.addEventListener('pointercancel', pointerEnd);
  stage.addEventListener('lostpointercapture', pointerEnd);
  control.addEventListener('click', click, true);
  control.addEventListener('dragstart', preventNativeDrag);
  control.addEventListener('keydown', keyDown);
  document.addEventListener('visibilitychange', activity);
  document.addEventListener('animationend', ancestorAnimationEnded, true);
  canvas.addEventListener('webglcontextlost', contextLost);
  canvas.addEventListener('webglcontextrestored', contextRestored);
  return () => {
    disposed = true; cancelAnimationFrame(frame); resizeObserver.disconnect(); visibility.disconnect();
    stage.removeEventListener('pointerdown', pointerDown); stage.removeEventListener('pointermove', pointerMove);
    stage.removeEventListener('pointerup', pointerEnd); stage.removeEventListener('pointercancel', pointerEnd);
    stage.removeEventListener('lostpointercapture', pointerEnd); control.removeEventListener('click', click, true);
    control.removeEventListener('dragstart', preventNativeDrag); control.removeEventListener('keydown', keyDown);
    if (originalDraggable === null) control.removeAttribute('draggable');
    else control.setAttribute('draggable', originalDraggable);
    document.removeEventListener('visibilitychange', activity);
    document.removeEventListener('animationend', ancestorAnimationEnded, true);
    canvas.removeEventListener('webglcontextlost', contextLost); canvas.removeEventListener('webglcontextrestored', contextRestored);
    delete stage.dataset.brandReady; delete stage.dataset.brandPlaying; delete stage.dataset.brandMotion; releaseResources();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
}
