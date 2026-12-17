// Rigid transforms, with a uniform scale at each model's root. Y is up, +Z faces the viewer.
export type Pose = number[];

export function move(p: Pose, x: number, y: number, z: number): Pose {
  const q = p.slice();
  for (let i = 0; i < 12; i += 4)
    q[i + 3] += p[i] * x + p[i + 1] * y + p[i + 2] * z;
  return q;
}
function rotate(p: Pose, angle: number, a: number, b: number): Pose {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const q = p.slice();
  for (let i = 0; i < 12; i += 4) {
    q[i + a] = c * p[i + a] + s * p[i + b];
    q[i + b] = c * p[i + b] - s * p[i + a];
  }
  return q;
}
export const pitch = (p: Pose, a: number) => rotate(p, a, 1, 2);
export const yaw = (p: Pose, a: number) => rotate(p, a, 2, 0);
export const roll = (p: Pose, a: number) => rotate(p, a, 0, 1);

const vertex = `#version 300 es
layout(location=0) in vec3 corner;
layout(location=1) in vec3 bevel;
layout(location=2) in vec4 rowX;
layout(location=3) in vec4 rowY;
layout(location=4) in vec4 rowZ;
layout(location=5) in vec4 size;
layout(location=6) in vec4 paint;
uniform vec2 resolution;
out vec3 n;
out vec3 uv;
flat out vec4 material;
void main(){
  mat3 basis = transpose(mat3(rowX.xyz,rowY.xyz,rowZ.xyz));
  vec3 radius = min(vec3(size.w),size.xyz);
  vec3 local = (size.xyz-radius)*corner + radius*bevel;
  vec3 pos = basis*local + vec3(rowX.w,rowY.w,rowZ.w);
  gl_Position = vec4(pos.xy*2./resolution-1.,-pos.z/1024.,1.);
  n=normalize(basis*bevel);
  uv=local/size.xyz;
  material=paint;
}`;
const fragment = `#version 300 es
precision highp float;
in vec3 n;
in vec3 uv;
flat in vec4 material;
uniform float time;
out vec4 pixel;
float band(float v, float center, float radius){
  return 1.-smoothstep(0.,radius,abs(v-center));
}
void main(){
  float finish=material.a;
  // Translucent ground contacts and swept propeller discs.
  if(finish<0.){
    float r=length(uv.xz);
    float a=material.r*pow(max(0.,1.-r*r),2.);
    if(finish < -1.5){
      float blade=abs(uv.z)/max(r,.001);
      a=(.12+.19*band(blade,0.,.75)+.16*band(r,.94,.06))*(1.-smoothstep(.96,1.,r));
    }
    pixel=vec4(vec3(.027,.051,.092)*a,a);
    return;
  }
  vec3 N=normalize(n);
  vec3 R=reflect(vec3(0,0,-1),N);
  float edge=pow(1.-max(N.z,0.),3.);
  vec3 key=normalize(vec3(-.48,.76,.54));
  float direct=max(0.,dot(key,N));
  float fill=max(0.,dot(normalize(vec3(.8,.12,.46)),N));
  vec3 light=vec3(.42,.48,.58)+vec3(.56,.53,.49)*direct+.24*N.y+.14*fill;
  vec3 color=material.rgb*light;
  // Broad studio softboxes and a cool rim along machined edges.
  float stripe=band(R.y+.28*R.x,.62,.27)+.7*band(R.x,-.84,.14);
  float glint=pow(max(0.,dot(R,key)),32.);
  color+=vec3(.86,.93,1.)*((.07+finish*.18)*stripe+(.27+.35*finish)*glint+.26*edge);
  color+=vec3(.30,.62,.96)*band(R.x,.88,.1)*.32;
  if(finish>1.5) color=material.rgb;
  if(finish>2.5){
    // The display travels with its phone, including its front glass and bezel.
    vec2 p=uv.xy;
    bool landscape=finish>3.5;
    p*=landscape?vec2(1.94,1.):vec2(1.,2.08);
    color=vec3(.012,.043,.091)+.064*stripe+.085*edge;
    color+=vec3(.015,.036,.063)*smoothstep(-.15,.15,p.y+.4*p.x-.45);
    vec2 eyes=vec2(abs(p.x)-(landscape?.58:.40),p.y);
    float blink=band(mod(time+(landscape?1.2:.0),4.4),3.6,.13);
    eyes.y/=(landscape?1.27:1.12)*(1.-.82*blink);
    float d=length(eyes);
    float radius=landscape?.30:.215;
    float glow=exp(-max(0.,d-radius)*7.);
    float lit=1.-smoothstep(radius-.04,radius+.04,d);
    if(!landscape){
      float bar=floor(abs(p.x)*12.+.5);
      float wave=.05+.24*exp(-.45*bar)*(.63+.37*cos(bar*2.5+time*8.));
      lit+=step(bar,5.)*band(p.x,sign(p.x)*bar/12.,.043)*band(p.y,-.96,wave);
      if(length(vec2(max(abs(p.x)-.18,0.),p.y-1.79))<.085) color=vec3(.002);
    }
    color+=vec3(.0,.23,.36)*glow+vec3(.26,.84,.98)*lit;
  }
  pixel=vec4(color,1.);
}`;

// Each vertex carries the center of a rounded corner and its unit surface normal.
// Instancing changes the dimensions and fillet without stretching the highlights.
function mesh(kind: 'box' | 'drum' | 'plane') {
  const points: number[] = [],
    indices: number[] = [];
  function grid(
    cols: number,
    rows: number,
    point: (i: number, j: number) => number[],
  ) {
    const start = points.length / 6;
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= cols; i++) {
        points.push(...point(i, j));
        if (i && j) {
          const k = start + j * (cols + 1) + i,
            h = k - cols - 1;
          indices.push(h - 1, h, k, h - 1, k, k - 1);
        }
      }
  }
  if (kind === 'plane')
    grid(1, 1, (x, z) => [x * 2 - 1, 0, z * 2 - 1, 0, 1, 0]);
  if (kind === 'box') {
    const t = [-1, -0.414, 0, 0, 0.414, 1];
    for (let side = 0; side < 3; side++)
      for (const sign of [-1, 1]) {
        grid(5, 5, (x, y) => {
          const dir = [sign, t[x], t[y]],
            c = [sign, x < 3 ? -1 : 1, y < 3 ? -1 : 1];
          const l = Math.hypot(...dir);
          return [0, 1, 2]
            .map((i) => c[(i + side) % 3])
            .concat([0, 1, 2].map((i) => dir[(i + side) % 3] / l));
        });
      }
  }
  if (kind === 'drum') {
    grid(24, 9, (i, j) => {
      const angle = (i * Math.PI) / 12,
        x = Math.cos(angle),
        z = Math.sin(angle);
      const cap = j === 0 || j === 9,
        sign = j < 5 ? -1 : 1;
      const a =
        (Math.max(-3, Math.min(3, j < 5 ? j - 4 : j - 5)) * Math.PI) / 6;
      return [
        cap ? 0 : x,
        sign,
        cap ? 0 : z,
        x * Math.cos(a),
        Math.sin(a),
        z * Math.cos(a),
      ];
    });
  }
  return { points, indices };
}

export function renderer(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()!;
  function attach(type: number, code: string) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER, vertex);
  attach(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error(
      gl.getProgramInfoLog(program) || 'Robot shaders unavailable',
    );
  gl.useProgram(program);
  const resolution = gl.getUniformLocation(program, 'resolution');
  const clock = gl.getUniformLocation(program, 'time');
  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  function batch(kind: Parameters<typeof mesh>[0], capacity: number) {
    const { points, indices } = mesh(kind);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array(indices),
      gl.STATIC_DRAW,
    );
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    for (let i = 0; i < 2; i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12);
    }
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    const data = new Float32Array(capacity * 20);
    gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 5; i++) {
      gl.enableVertexAttribArray(i + 2);
      gl.vertexAttribPointer(i + 2, 4, gl.FLOAT, false, 80, i * 16);
      gl.vertexAttribDivisor(i + 2, 1);
    }
    let count = 0;
    return {
      add(
        p: Pose,
        w: number,
        h: number,
        d: number,
        r: number,
        color: number,
        finish = 0,
      ) {
        if (count >= capacity) throw new Error('Robot part limit exceeded');
        const offset = count++ * 20;
        data.set(p, offset);
        data.set(
          [
            w / 2,
            h / 2,
            d / 2,
            r,
            (color >> 16) / 255,
            ((color >> 8) & 255) / 255,
            (color & 255) / 255,
            finish,
          ],
          offset + 12,
        );
      },
      draw() {
        if (!count) return;
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, count * 20);
        gl.drawElementsInstanced(
          gl.TRIANGLES,
          indices.length,
          gl.UNSIGNED_SHORT,
          0,
          count,
        );
        count = 0;
      },
    };
  }
  const boxes = batch('box', 256),
    drums = batch('drum', 256),
    planes = batch('plane', 32);
  return {
    box: boxes.add,
    drum(
      p: Pose,
      r: number,
      h: number,
      bevel: number,
      color: number,
      finish = 0,
    ) {
      drums.add(p, r * 2, h, r * 2, bevel, color, finish);
    },
    shadow(p: Pose, w: number, d: number, strength: number) {
      planes.add(p, w, 0.01, d, 0, Math.round(strength * 255) << 16, -1);
    },
    propeller(p: Pose, d: number) {
      planes.add(p, d, 0.01, d, 0, 0, -2);
    },
    present(width: number, height: number, time: number) {
      gl.uniform1f(clock, time);
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.uniform2f(resolution, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      boxes.draw();
      drums.draw();
      gl.enable(gl.BLEND);
      gl.depthMask(false);
      planes.draw();
      gl.depthMask(true);
      gl.disable(gl.BLEND);
    },
  };
}
export type Studio = ReturnType<typeof renderer>;
