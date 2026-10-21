// Orthographic globe: local Natural Earth geometry, no map SDK, WebGL, or remote tiles.
interface Vector { x: number; y: number; z: number }
interface Projection extends Vector { visible: boolean }
interface LandData { dots: number[]; coasts: number[][] }
interface Destination { name: string; latitude: number; longitude: number }
interface Flight { destination: Destination; points: Vector[]; start: number; duration: number }

const RAD = Math.PI / 180;
const STORE = toVector(83.3040824, 17.7199676);
const DESTINATIONS: Destination[] = [
  { name: 'LONDON', latitude: 51.51, longitude: -.13 },
  { name: 'SINGAPORE', latitude: 1.35, longitude: 103.82 },
  { name: 'DUBAI', latitude: 25.2, longitude: 55.27 },
  { name: 'SYDNEY', latitude: -33.87, longitude: 151.21 },
  { name: 'NEW YORK', latitude: 40.71, longitude: -74.01 },
  { name: 'CAPE TOWN', latitude: -33.92, longitude: 18.42 },
  { name: 'TOKYO', latitude: 35.68, longitude: 139.69 },
  { name: 'PARIS', latitude: 48.86, longitude: 2.35 },
  { name: 'TORONTO', latitude: 43.65, longitude: -79.38 },
  { name: 'LOS ANGELES', latitude: 34.05, longitude: -118.24 },
  { name: 'SAO PAULO', latitude: -23.55, longitude: -46.63 },
  { name: 'AUCKLAND', latitude: -36.85, longitude: 174.76 },
];

function toVector(longitude: number, latitude: number): Vector {
  const lon = longitude * RAD, lat = latitude * RAD;
  return { x: Math.cos(lat) * Math.sin(lon), y: Math.sin(lat), z: Math.cos(lat) * Math.cos(lon) };
}

function vectors(coordinates: number[]): Vector[] {
  const result: Vector[] = [];
  for (let index = 0; index < coordinates.length; index += 2)
    result.push(toVector(coordinates[index] / 100, coordinates[index + 1] / 100));
  return result;
}

function flightPoints(destination: Destination): Vector[] {
  const end = toVector(destination.longitude, destination.latitude);
  const angle = Math.acos(Math.max(-1, Math.min(1, STORE.x * end.x + STORE.y * end.y + STORE.z * end.z)));
  return Array.from({ length: 81 }, (_, index) => {
    const t = index / 80;
    const a = Math.sin((1 - t) * angle) / Math.sin(angle);
    const b = Math.sin(t * angle) / Math.sin(angle);
    const altitude = 1 + Math.sin(Math.PI * t) * (.13 + angle * .12);
    return { x: (STORE.x * a + end.x * b) * altitude, y: (STORE.y * a + end.y * b) * altitude, z: (STORE.z * a + end.z * b) * altitude };
  });
}

function gridLines(): Vector[][] {
  const lines: Vector[][] = [];
  for (let lat = -60; lat <= 60; lat += 30)
    lines.push(Array.from({ length: 121 }, (_, i) => toVector(i * 3 - 180, lat)));
  for (let lon = -180; lon < 180; lon += 30)
    lines.push(Array.from({ length: 61 }, (_, i) => toVector(lon, i * 3 - 90)));
  return lines;
}

export async function createDeliveryGlobe(stage: HTMLElement, canvas: HTMLCanvasElement, pin: HTMLAnchorElement, control: HTMLElement, signal: AbortSignal): Promise<(() => void) | undefined> {
  const context = canvas.getContext('2d', { alpha: true });
  if (!context) return;
  const response = await fetch('/globe/land-v1.json', { signal });
  if (!response.ok) throw new Error('Globe geography unavailable');
  const data: LandData = await response.json();
  if (signal.aborted) return;

  const land = vectors(data.dots);
  const coasts = data.coasts.map(vectors);
  const grid = gridLines();
  const plane = new Path2D('M0 -8 C1 -8 1.3 -6 1.3 -4 L1.3 -1.5 L7 2 L7 3.5 L1.2 2 L1.2 5.2 L3.2 6.7 L3.2 7.7 L0 6.8 L-3.2 7.7 L-3.2 6.7 L-1.2 5.2 L-1.2 2 L-7 3.5 L-7 2 L-1.3 -1.5 L-1.3 -4 C-1.3 -6 -1 -8 0 -8 Z');
  const routeCache = DESTINATIONS.map(destination => flightPoints(destination));
  let width = 0, height = 0, pixelRatio = 1;
  let elapsed = 0, previousFrame = 0, animationFrame = 0;
  let visible = false, disposed = false;
  let flights: Flight[] = [];
  let nextFlight = .9;
  let departure = 0;
  let available = [0, 1, 5, 3, ...[2, 4, 6, 7, 8, 9, 10, 11].sort(() => Math.random() - .5)];
  let radius = 0, centerX = 0, centerY = 0, cosLon = 1, sinLon = 0, cosLat = 1, sinLat = 0;
  let viewLongitude = 106, viewLatitude = 22;
  let interacted = false, lastInteraction = 0;
  let activePointer: number | null = null;
  let pointerX = 0, pointerY = 0, pointerTime = 0;
  let longitudeVelocity = 0, latitudeVelocity = 0;

  function clampLatitude(value: number) { return Math.max(-80, Math.min(80, value)); }

  function updateCamera(delta: number) {
    if (!interacted) {
      const eased = 1 - Math.pow(1 - Math.min(1, elapsed / 3.6), 3);
      viewLongitude = 106 - eased * 44 - Math.max(0, elapsed - 10) * 3;
      viewLatitude = 22 + Math.sin(elapsed * .06) * 5;
    } else if (activePointer === null) {
      viewLongitude += longitudeVelocity * delta;
      viewLatitude = clampLatitude(viewLatitude + latitudeVelocity * delta);
      longitudeVelocity *= Math.exp(-5 * delta);
      latitudeVelocity *= Math.exp(-5 * delta);
      // Resume from the user's position, without snapping back to the opening view.
      if (elapsed - lastInteraction > 6) viewLongitude -= 3 * delta;
    }
  }

  function markInteraction() {
    interacted = true;
    lastInteraction = elapsed;
    stage.dataset.globeInteracted = 'true';
  }

  function pointerDown(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || activePointer !== null) return;
    markInteraction();
    activePointer = event.pointerId;
    pointerX = event.clientX; pointerY = event.clientY; pointerTime = event.timeStamp;
    longitudeVelocity = 0; latitudeVelocity = 0;
    control.setPointerCapture(event.pointerId);
    control.dataset.dragging = 'true';
    control.focus({ preventScroll: true });
  }

  function pointerMove(event: PointerEvent) {
    if (event.pointerId !== activePointer) return;
    const sensitivity = 150 / Math.max(80, radius);
    const longitudeChange = -(event.clientX - pointerX) * sensitivity;
    const latitudeChange = (event.clientY - pointerY) * sensitivity;
    const delta = Math.max(.016, (event.timeStamp - pointerTime) / 1000);
    viewLongitude += longitudeChange;
    viewLatitude = clampLatitude(viewLatitude + latitudeChange);
    longitudeVelocity = Math.max(-220, Math.min(220, longitudeChange / delta));
    latitudeVelocity = Math.max(-150, Math.min(150, latitudeChange / delta));
    pointerX = event.clientX; pointerY = event.clientY; pointerTime = event.timeStamp;
    lastInteraction = elapsed;
  }

  function pointerEnd(event: PointerEvent) {
    if (event.pointerId !== activePointer) return;
    activePointer = null;
    lastInteraction = elapsed;
    if (event.type !== 'pointerup' || event.timeStamp - pointerTime > 100) {
      longitudeVelocity = 0; latitudeVelocity = 0;
    }
    delete control.dataset.dragging;
    if (control.hasPointerCapture(event.pointerId)) control.releasePointerCapture(event.pointerId);
  }

  function resetView() {
    markInteraction();
    viewLongitude = 62; viewLatitude = 22;
    longitudeVelocity = 0; latitudeVelocity = 0;
    draw();
  }

  function keyDown(event: KeyboardEvent) {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') { resetView(); return; }
    markInteraction();
    longitudeVelocity = 0; latitudeVelocity = 0;
    const step = event.shiftKey ? 25 : 12;
    if (event.key === 'ArrowLeft') viewLongitude += step;
    if (event.key === 'ArrowRight') viewLongitude -= step;
    if (event.key === 'ArrowUp') viewLatitude = clampLatitude(viewLatitude - step);
    if (event.key === 'ArrowDown') viewLatitude = clampLatitude(viewLatitude + step);
    draw();
  }

  function project(point: Vector): Projection {
    const x = point.x * cosLon - point.z * sinLon;
    const depth = point.x * sinLon + point.z * cosLon;
    const y = point.y * cosLat - depth * sinLat;
    const z = point.y * sinLat + depth * cosLat;
    return { x: centerX + x * radius, y: centerY - y * radius, z, visible: z >= 0 || x * x + y * y > 1.005 };
  }

  function line(points: Vector[], color: string, thickness: number, from = 0, to = points.length - 1) {
    context!.beginPath();
    let penDown = false;
    for (let index = from; index <= to; index++) {
      const p = project(points[index]);
      if (p.visible) {
        if (penDown) context!.lineTo(p.x, p.y);
        else context!.moveTo(p.x, p.y);
        penDown = true;
      } else penDown = false;
    }
    context!.strokeStyle = color;
    context!.lineWidth = thickness;
    context!.stroke();
  }

  function draw() {
    if (!width || !height) return;
    const intro = Math.min(1, elapsed / 3.6);
    const eased = 1 - Math.pow(1 - intro, 3);
    const longitude = viewLongitude * RAD;
    const latitude = viewLatitude * RAD;
    cosLon = Math.cos(longitude); sinLon = Math.sin(longitude);
    cosLat = Math.cos(latitude); sinLat = Math.sin(latitude);
    radius = Math.min(width * .405, height * .39) * (.72 + .28 * eased);
    centerX = width / 2; centerY = height * .51;
    control.style.left = `${centerX - radius}px`;
    control.style.top = `${centerY - radius}px`;
    control.style.width = `${radius * 2}px`;
    control.style.height = `${radius * 2}px`;
    control.tabIndex = 0;
    context!.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context!.clearRect(0, 0, width, height);

    const atmosphere = context!.createRadialGradient(centerX, centerY, radius * .91, centerX, centerY, radius * 1.22);
    atmosphere.addColorStop(0, 'rgba(196,172,94,.10)');
    atmosphere.addColorStop(.35, 'rgba(196,172,94,.045)');
    atmosphere.addColorStop(1, 'rgba(196,172,94,0)');
    context!.fillStyle = atmosphere;
    context!.beginPath(); context!.arc(centerX, centerY, radius * 1.22, 0, Math.PI * 2); context!.fill();

    const ocean = context!.createRadialGradient(centerX - radius * .4, centerY - radius * .5, radius * .03, centerX + radius * .2, centerY + radius * .15, radius * 1.2);
    ocean.addColorStop(0, '#282018'); ocean.addColorStop(.5, '#13100d'); ocean.addColorStop(1, '#050504');
    context!.fillStyle = ocean;
    context!.beginPath(); context!.arc(centerX, centerY, radius, 0, Math.PI * 2); context!.fill();
    context!.strokeStyle = 'rgba(196,172,94,.3)'; context!.lineWidth = .7; context!.stroke();
    for (const points of grid) line(points, 'rgba(196,172,94,.085)', .55);
    for (const points of coasts) line(points, 'rgba(196,172,94,.22)', .6);

    // Batch dots by illumination instead of issuing thousands of individual fill calls.
    const buckets: Projection[][] = Array.from({ length: 6 }, () => []);
    for (const point of land) {
      const p = project(point);
      if (p.z > 0) buckets[Math.min(5, Math.floor(p.z * 6))].push(p);
    }
    for (let bucket = 0; bucket < buckets.length; bucket++) {
      const dotRadius = Math.max(.55, radius * .0051) * (.75 + bucket * .055);
      context!.beginPath();
      for (const point of buckets[bucket]) {
        context!.moveTo(point.x + dotRadius, point.y);
        context!.arc(point.x, point.y, dotRadius, 0, Math.PI * 2);
      }
      context!.fillStyle = `rgba(211,184,118,${.22 + bucket * .12})`;
      context!.fill();
    }

    if (elapsed >= nextFlight) {
      if (departure >= available.length) {
        available = DESTINATIONS.map((_, index) => index).sort(() => Math.random() - .5);
        departure = 0;
      }
      const index = available[departure++];
      flights.push({ destination: DESTINATIONS[index], points: routeCache[index], start: elapsed, duration: 6.5 + Math.random() * 2 });
      nextFlight = elapsed + .8;
    }
    flights = flights.filter(flight => elapsed - flight.start < flight.duration + 1.8);
    for (const flight of flights) {
      const age = elapsed - flight.start;
      const progress = Math.min(1, age / flight.duration);
      const fade = Math.min(1, age * 2, (flight.duration + 1.8 - age) / 1.8);
      const cursor = Math.min(80, Math.floor(progress * 80));
      line(flight.points, `rgba(196,172,94,${.19 * fade})`, .8);
      line(flight.points, `rgba(235,204,133,${.75 * fade})`, 1.1, Math.max(0, cursor - 16), cursor);
      const end = project(flight.points[80]);
      if (end.z > .08) {
        context!.fillStyle = `rgba(232,207,145,${.75 * fade})`;
        context!.beginPath(); context!.arc(end.x, end.y, 2, 0, Math.PI * 2); context!.fill();
        if (progress > .68) {
          const alignRight = end.x > width * .62;
          context!.font = `${Math.max(8, Math.min(10, width * .02))}px "Spectral", serif`;
          context!.textAlign = alignRight ? 'right' : 'left';
          context!.fillText(flight.destination.name, end.x + (alignRight ? -7 : 7), end.y - 5);
        }
      }
      if (progress < 1) {
        const low = flight.points[cursor], high = flight.points[Math.min(80, cursor + 1)];
        const mix = progress * 80 - cursor;
        const location = project({ x: low.x + (high.x - low.x) * mix, y: low.y + (high.y - low.y) * mix, z: low.z + (high.z - low.z) * mix });
        if (location.visible) {
          const heading = project(high);
          context!.save(); context!.translate(location.x, location.y);
          context!.rotate(Math.atan2(heading.y - location.y, heading.x - location.x) + Math.PI / 2);
          const size = Math.max(.67, Math.min(.9, width / 520));
          context!.scale(size, size);
          context!.fillStyle = `rgba(255,239,202,${fade})`;
          context!.shadowColor = 'rgba(225,187,102,.6)'; context!.shadowBlur = 7;
          context!.fill(plane); context!.restore();
        }
      }
    }

    const store = project(STORE);
    const storeVisible = store.z > .08;
    pin.style.left = `${store.x}px`;
    pin.style.top = `${store.y}px`;
    pin.style.opacity = storeVisible ? '1' : '0';
    pin.style.visibility = storeVisible ? 'visible' : 'hidden';
    pin.style.setProperty('--pin-label-shift', store.x > width * .7 ? '-85%' : '-50%');
    stage.dataset.globeReady = 'true';
  }

  function resize() {
    const bounds = stage.getBoundingClientRect();
    width = bounds.width; height = bounds.height;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio); canvas.height = Math.round(height * pixelRatio);
    draw();
  }

  function tick(time: number) {
    if (disposed || !visible || document.hidden) { animationFrame = 0; return; }
    const seconds = previousFrame ? Math.min((time - previousFrame) / 1000, .1) : 0;
    previousFrame = time;
    elapsed += seconds;
    updateCamera(seconds);
    draw();
    animationFrame = requestAnimationFrame(tick);
  }

  function syncPlayback() {
    const playing = visible && !document.hidden && !disposed;
    stage.dataset.globePlaying = String(playing);
    if (playing && !animationFrame) { previousFrame = 0; animationFrame = requestAnimationFrame(tick); }
    else if (!playing) { cancelAnimationFrame(animationFrame); animationFrame = 0; previousFrame = 0; }
  }

  const viewObserver = new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting);
    syncPlayback();
  }, { threshold: .05 });
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  viewObserver.observe(stage);
  document.addEventListener('visibilitychange', syncPlayback);
  control.addEventListener('pointerdown', pointerDown);
  control.addEventListener('pointermove', pointerMove);
  control.addEventListener('pointerup', pointerEnd);
  control.addEventListener('pointercancel', pointerEnd);
  control.addEventListener('lostpointercapture', pointerEnd);
  control.addEventListener('keydown', keyDown);
  resize();

  return () => {
    disposed = true;
    cancelAnimationFrame(animationFrame);
    resizeObserver.disconnect(); viewObserver.disconnect();
    document.removeEventListener('visibilitychange', syncPlayback);
    control.removeEventListener('pointerdown', pointerDown);
    control.removeEventListener('pointermove', pointerMove);
    control.removeEventListener('pointerup', pointerEnd);
    control.removeEventListener('pointercancel', pointerEnd);
    control.removeEventListener('lostpointercapture', pointerEnd);
    control.removeEventListener('keydown', keyDown);
  };
}
