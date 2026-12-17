import fragment from './planet.glsl?raw';

const vertex = `#version 300 es
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2. - 1., 0., 1.);
}`;

function createScene(gl: WebGL2RenderingContext, image: HTMLImageElement) {
  const program = gl.createProgram()!;
  function attach(type: number, source: string) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER, vertex);
  attach(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error(
      gl.getProgramInfoLog(program) || 'Orbit renderer unavailable',
    );
  gl.useProgram(program);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.generateMipmap(gl.TEXTURE_2D);
  const location = (name: string) => gl.getUniformLocation(program, name);
  const size = location('size'),
    view = location('view'),
    orbit = location('orbit'),
    moons = location('moons[0]'),
    time = location('time'),
    night = location('night');
  const points = new Float32Array(12);

  const radius = 3.89;
  return (
    t: number,
    x: number,
    y: number,
    r: number,
    tilt: number,
    pull: number,
  ) => {
    // Rotate the orbital plane around its line of nodes, then project towards
    // the camera. A closer camera makes the front pass faster and larger.
    const c = Math.cos(tilt),
      s = Math.sin(tilt);
    const incline = 0.15 + 0.022 * pull;
    const perspective = (0.22 + 0.21 * pull) * Math.sqrt(1 - incline * incline);
    // Ease from the slower opening sweep into steady orbital motion.
    const ramp = Math.max(0, Math.min(1, (t - duration + 0.45) / 0.9));
    const orbitTime =
      0.4 * t + 0.6 * (0.45 * ramp * ramp + Math.max(0, t - duration - 0.45));
    let front = 0;
    for (let i = 0; i < 3; i++) {
      const angle = Math.PI * 2 * (orbitTime / 14.4 - i / 3) - 0.22;
      const depth = Math.cos(angle);
      const scale = 1 / (1 - perspective * depth);
      const dx = Math.sin(angle) * radius * scale;
      const dy = incline * depth * radius * scale;
      points[i * 4] = dx * c - dy * s;
      points[i * 4 + 1] = dx * s + dy * c;
      points[i * 4 + 2] = 0.306 * scale;
      points[i * 4 + 3] = depth;
      if (depth > points[front * 4 + 3]) front = i;
    }
    const w = gl.drawingBufferWidth,
      h = gl.drawingBufferHeight;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(size, w, h);
    gl.uniform4f(view, x, y, r, radius);
    gl.uniform4f(orbit, c, s, incline, perspective);
    gl.uniform4fv(moons, points);
    gl.uniform1f(time, t);
    gl.uniform1f(
      night,
      document.documentElement.dataset.theme === 'dark' ? 1 : 0,
    );
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return {
      front,
      x: points[front * 4],
      y: points[front * 4 + 1],
      radius: points[front * 4 + 2],
      depth: points[front * 4 + 3],
    };
  };
}

const ease = (value: number) => {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
};

const duration = 2.55;

export function mountOrbit(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const foreground =
    root.parentElement!.querySelector<HTMLElement>('.hero-foreground')!;
  const viewport = foreground.parentElement!;
  const header = document.querySelector<HTMLElement>('.site-header')!;
  const frame = root.querySelector<HTMLElement>('.feedback-loop')!;
  const labels = root.querySelectorAll<HTMLElement>('.moon-name');
  const halfWidths = new Float32Array(labels.length);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const image = new Image();
  let scene: ReturnType<typeof createScene> | undefined;
  let visible = false,
    dirty = true;
  let handle = 0,
    previous = 0,
    elapsed = 0;
  let width = 0,
    height = 0,
    scale = 1;
  let targetX = 0,
    targetY = 0,
    finalRadius = 0,
    initialRadius = 0,
    roll = 0;
  let entering = root.classList.contains('opening');

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const target = frame.getBoundingClientRect();
    labels.forEach((label, i) => {
      halfWidths[i] = label.offsetWidth / 2;
    });
    width = bounds.width;
    height = bounds.height;
    targetX = target.left - bounds.left + target.width / 2;
    targetY = target.top - bounds.top + target.height / 2;
    finalRadius = (target.width * 22) / 212;
    if (entering) {
      const area = viewport.getBoundingClientRect();
      foreground.style.transformOrigin = `${targetX - area.left}px ${targetY - area.top}px`;
      header.style.transformOrigin = `${targetX - header.offsetLeft}px ${targetY - header.offsetTop}px`;
    }
    // Roll the orbit into the long axis of a portrait screen. Fit its
    // projected outer edges before moving the camera towards the header.
    roll = 0.9 * ease((1.54 - width / height) / 0.96);
    const angle = 0.235 + roll;
    initialRadius = Math.min(
      width * 0.212,
      height * 0.202,
      width / (8.65 * Math.cos(angle) + 0.94),
      height / (8.65 * Math.sin(angle) + 1.12),
    );
    scale = Math.min(
      Math.max(devicePixelRatio, 1.5),
      3,
      Math.sqrt(2200000 / (width * height)),
    );
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    dirty = false;
  }

  function projectForeground(progress: number, dx: number, dy: number) {
    if (progress < 0.42) return;
    if (!root.classList.contains('revealing')) root.classList.add('revealing');
    // A closer plane scales with inverse camera distance about the planet.
    const remaining = Math.max(0, (0.94 - progress) / 0.57);
    const zoom = 1 / (1 - 0.7 * remaining ** 3);
    // Soften the edges as letters and robots cross the viewport.
    viewport.style.setProperty(
      '--edge',
      `${16 * (1 - ease((progress - 0.54) / 0.36))}%`,
    );
    foreground.style.transform = `translate3d(${dx}px,${dy}px,0) scale(${zoom})`;
    foreground.style.opacity = String(ease((progress - 0.42) / 0.36));
    // Bring navigation in from above as the planet clears the header.
    header.style.transform = `translateY(${-(zoom - 1) * 100}%) scale(${zoom})`;
    header.style.opacity = String(ease((progress - 0.55) / 0.32));
  }

  function settle() {
    if (!entering) return;
    entering = false;
    root.classList.remove('opening', 'revealing');
    viewport.style.removeProperty('--edge');
    for (const layer of [foreground, header]) {
      layer.style.transform = '';
      layer.style.transformOrigin = '';
      layer.style.opacity = '';
    }
    dirty = true;
    inputs.abort();
  }

  function tick(now: number) {
    if (!scene) return;
    if (previous) elapsed += (now - previous) / 1000;
    previous = now;
    if (elapsed >= duration || !root.classList.contains('opening')) settle();
    if (dirty) resize();
    const progress = entering ? elapsed / duration : 1;
    const pull = 1 - ease(progress * 1.13);
    const drift = 1 - ease((progress - 0.2) / 0.49);
    const radius = finalRadius * Math.pow(initialRadius / finalRadius, pull);
    const x = targetX + (width * 0.5 - targetX) * drift;
    const y = targetY + (height * 0.5 - targetY) * drift;
    if (entering) projectForeground(progress, x - targetX, y - targetY);
    const focus = scene(
      elapsed,
      x * scale,
      y * scale,
      radius * scale,
      -0.235 - roll * pull,
      pull,
    );
    // Keep the whole word clear of Earth, including on short phones.
    const half = halfWidths[focus.front];
    const nameX = Math.max(half, Math.min(width - half, x + focus.x * radius));
    const gap = (Math.abs(nameX - x) - half) / radius;
    const clearance = 1.1 * (1 - ease((gap - 0.4) / 0.94));
    const nameY = Math.min(
      height - 24,
      y + Math.max(clearance, focus.y + 1.46 * focus.radius) * radius + 5,
    );
    labels.forEach((label, i) => {
      if (i === focus.front) {
        label.style.transform = `translate(${nameX}px,${nameY}px) translateX(-50%)`;
        label.style.opacity = String(ease((focus.depth - 0.5) / 0.15));
      } else label.style.opacity = '0';
    });
    if (!root.classList.contains('rendered')) root.classList.add('rendered');
    handle = requestAnimationFrame(tick);
  }

  function stop() {
    cancelAnimationFrame(handle);
    handle = previous = 0;
    settle();
  }
  function fallback() {
    stop();
    root.classList.remove('rendered');
    labels.forEach((label) => label.removeAttribute('style'));
  }
  function sync() {
    if (reduced.matches) return fallback();
    if (!visible || document.hidden) return stop();
    if (handle) return;
    if (!image.src) {
      image.src = canvas.dataset.atlas!;
      return;
    }
    if (!image.complete || !image.naturalWidth) return;
    if (!scene) {
      try {
        const gl = canvas.getContext('webgl2', {
          alpha: true,
          antialias: false,
        });
        if (!gl || gl.isContextLost()) return fallback();
        scene = createScene(gl, image);
      } catch (error) {
        console.warn('Using static orbit illustration', error);
        return fallback();
      }
    }
    dirty = true;
    handle = requestAnimationFrame(tick);
  }

  const inputs = new AbortController();
  if (entering) {
    for (const event of ['pointerdown', 'keydown', 'wheel', 'scroll'])
      window.addEventListener(event, settle, {
        passive: true,
        signal: inputs.signal,
      });
  }
  image.addEventListener('load', sync);
  image.addEventListener('error', fallback);
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    scene = undefined;
    fallback();
  });
  canvas.addEventListener('webglcontextrestored', sync);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  const observer = new ResizeObserver(() => {
    dirty = true;
  });
  observer.observe(root);
  observer.observe(frame);
  labels.forEach((label) => observer.observe(label));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(frame);
}
