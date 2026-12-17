import {
  move,
  pitch,
  roll,
  yaw,
  type Pose,
  type Studio,
} from './robot-renderer';

const { cos, sin, PI } = Math;
const tau = 2 * PI;
const sides = [-1, 1];
const white = 0xe0e6ed,
  pearl = 0xb2becd,
  steel = 0x79889a,
  metal = 0x434e60;
const dark = 0x1c2430,
  rubber = 0x101521,
  glass = 0x060c17,
  cyan = 0x41efff,
  copper = 0xc28051;

// Portrait phones sit in a two-sided cradle. The chest mount uses a landscape phone.
function phone(s: Studio, p: Pose, height: number, landscape = false) {
  const w = landscape ? height * 1.98 : height * 0.49;
  const h = height,
    u = landscape ? w : h;
  s.box(
    move(p, 0, 0, -0.066 * u),
    w * 0.85,
    h * 0.38,
    u * 0.065,
    u * 0.033,
    dark,
  );
  s.box(p, w, h, 0.065 * u, 0.071 * u, copper, 0.75);
  s.box(
    move(p, 0, 0, 0.024 * u),
    w - 0.014 * u,
    h - 0.014 * u,
    0.038 * u,
    0.067 * u,
    glass,
    0.3,
  );
  s.box(
    move(p, 0, 0, 0.043 * u),
    w - 0.045 * u,
    h - 0.048 * u,
    0.01 * u,
    0.052 * u,
    glass,
    landscape ? 4 : 3,
  );
  for (const side of sides) {
    s.box(
      move(p, side * w * 0.505, 0, -0.014 * u),
      0.058 * u,
      0.182 * u,
      0.125 * u,
      0.023 * u,
      rubber,
    );
    s.box(
      move(p, side * w * 0.54, 0, -0.014 * u),
      0.018 * u,
      0.144 * u,
      0.078 * u,
      0.009 * u,
      metal,
      0.45,
    );
  }
}

function lens(s: Studio, p: Pose, r: number) {
  const front = pitch(p, PI / 2);
  s.drum(front, r, 0.55 * r, r * 0.1, dark, 0.8);
  s.drum(move(front, 0, 0.29 * r, 0), r * 0.8, r * 0.1, r * 0.04, cyan, 2);
  s.drum(move(front, 0, 0.36 * r, 0), r * 0.68, r * 0.14, r * 0.06, glass, 0.6);
  s.drum(
    move(front, -0.18 * r, 0.44 * r, -0.2 * r),
    r * 0.17,
    0.04 * r,
    0.01 * r,
    0x9afaff,
    2,
  );
}

// Axle along local X. Both links terminate at the bearing center.
function bearing(s: Studio, p: Pose, r: number, width: number) {
  const axle = roll(p, PI / 2);
  s.drum(axle, r, width, r * 0.15, dark, 0.45);
  for (const side of sides) {
    const cap = move(axle, 0, (side * width) / 2, 0);
    s.drum(cap, 0.78 * r, 0.19 * r, r * 0.07, steel, 0.85);
    s.drum(
      move(cap, 0, side * r * 0.1, 0),
      r * 0.5,
      r * 0.13,
      0.05 * r,
      metal,
      0.4,
    );
    s.drum(
      move(cap, 0, side * r * 0.17, 0),
      r * 0.2,
      r * 0.08,
      0.03 * r,
      pearl,
      0.6,
    );
  }
}

// The turn is in the ground plane. A stance foot keeps its world position while
// the hip travels past it. The other foot swings to the next contact in the arc.
export function walker(s: Studio, ground: Pose, t: number) {
  const stride = t / 1.14 + 0.16;
  const angle = (stride * tau) / 8 + 0.5;
  const radius = 65;
  const root = yaw(
    move(ground, -radius * cos(angle), 0, radius * sin(angle)),
    angle,
  );
  const beat = tau * stride;
  const sway = 1.6 * cos(beat);
  const height = 49.6 + 1.0 * cos(beat * 2);
  const hip = move(root, sway, height, 0);
  s.shadow(root, 66, 54, 0.19);
  s.box(hip, 20, 10, 14, 4, dark);
  s.box(move(hip, 0, 2, 1), 21, 7, 14, 2.8, pearl);
  for (const side of sides) {
    const phase = ((stride + (side < 0 ? 0.5 : 0) + 0.5) % 1) - 0.5;
    const swing = Math.max(0, Math.min(1, (Math.abs(phase) - 0.285) / 0.43));
    const step = swing * swing * (3 - 2 * swing);
    const delta = ((Math.sign(phase) * step - phase) * tau) / 8;
    // The signed foot angle passes through zero at the top of the swing,
    // where the wrapped phase changes sign.
    const arch = sin(PI * swing) ** 2;
    const lift = 6.3 * arch;
    const track = radius - side * 6.4;
    const x = radius - track * cos(delta),
      z = track * sin(delta);
    const ankle = yaw(move(root, x, 6.3 + lift, z), delta);
    const foot = pitch(ankle, Math.sign(phase) * 0.52 * cos(PI * swing) * arch);
    s.shadow(yaw(move(root, x, 0.1, z), delta), 19, 28, 0.53 - lift * 0.044);
    s.box(move(foot, 0, -4.9, 2), 10.3, 2.7, 18, 1.3, rubber);
    s.box(move(foot, 0, -2.7, 2.2), 10, 4, 17.5, 1.85, white);
    s.box(move(foot, 0, -0.4, -0.4), 8, 4, 10, 1.4, pearl);
    bearing(s, ankle, 3.1, 7.5);

    const dx = x - side * 6.4 - sway,
      dy = height - 6.3 - lift;
    const distance = Math.hypot(dx, dy, z);
    const bend = Math.acos(Math.min(1, distance / 46.6));
    const socket = roll(move(hip, side * 6.4, 0, 0), Math.atan2(dx, dy));
    const thigh = pitch(socket, -Math.atan2(z, Math.hypot(dx, dy)) - bend);
    const knee = move(thigh, 0, -23.3, 0);
    const shin = pitch(knee, 2 * bend);
    for (const leg of [thigh, shin]) {
      s.box(move(leg, 0, -11.65, 0), 7.2, 23.3, 7.5, 2.5, dark);
      s.box(move(leg, 0, -10.8, 0.4), 9.4, 14.6, 10.5, 2.6, white);
      s.box(move(leg, side * 4.65, -11.3, -0.2), 0.4, 7, 3.5, 0.2, steel, 0.45);
    }
    bearing(s, knee, 4.6, 10);
    s.box(move(shin, 0, -2.1, 3.3), 7.4, 6.1, 4.4, 1.9, pearl);
  }

  const torso = roll(
    pitch(yaw(hip, -0.11 * sin(beat)), 0.065),
    -0.03 * cos(beat),
  );
  s.drum(move(torso, 0, 7, 0), 7.3, 9, 1, dark);
  s.drum(move(torso, 0, 8, 0), 7.5, 1, 0.3, steel, 0.7);
  s.box(move(torso, 0, 18, 0), 25, 22, 15, 5.5, white);
  s.box(move(torso, 0, 20, -7), 19, 16, 6, 2.5, metal);
  for (let i = 0; i < 4; i++)
    s.box(move(torso, 0, 16 + i * 2, -10), 12, 0.85, 0.55, 0.3, rubber);
  phone(s, move(torso, 0, 20, 8.1), 14.4, true);
  s.drum(move(torso, 0, 31, 0), 5, 6, 0.7, metal, 0.5);
  const head = yaw(
    pitch(move(torso, 0, 38, 0), -0.085 + 0.03 * cos(beat * 2)),
    0.2 + 0.16 * sin(beat * 0.5),
  );
  s.box(head, 18.4, 14.5, 15, 5.1, white);
  s.box(move(head, 0, 0.1, 5.7), 16.6, 10.3, 5, 3.7, glass, 0.45);
  lens(s, move(head, 0, 0.1, 8.1), 3.7);
  for (const side of sides) {
    s.drum(roll(move(head, side * 9, 0, 0), PI / 2), 3.8, 1.9, 0.6, metal, 0.5);
    s.drum(roll(move(head, side * 10, 0, 0), PI / 2), 2.5, 0.44, 0.2, pearl);
    const shoulder = move(torso, side * 16.7, 24, 0);
    const upper = roll(
      pitch(shoulder, -side * 0.39 * sin(beat) + 0.18),
      side * 0.095,
    );
    const elbow = move(upper, 0, -16, 0);
    const forearm = pitch(elbow, -0.45 + side * 0.13 * sin(beat));
    bearing(s, shoulder, 5.1, 8.5);
    s.box(move(upper, 0, -2, 0), 9.5, 10.7, 11, 4, white);
    s.box(move(upper, 0, -10, 0), 6, 12, 6.5, 2, dark);
    s.box(move(upper, 0, -8, 0.5), 7.8, 8, 8, 2.6, pearl);
    bearing(s, elbow, 3.7, 7.5);
    s.box(move(forearm, 0, -8, 0), 7, 13, 8, 2.8, white);
    s.drum(move(forearm, 0, -14, 0), 2.9, 3, 0.6, dark);
    s.box(move(forearm, 0, -17.7, 0), 5.4, 6, 6.5, 2.1, metal);
    for (const finger of sides)
      s.box(move(forearm, finger * 1.7, -20, 0.7), 1.7, 4, 4.2, 0.8, rubber);
  }
}

// Wheel circumference and chassis displacement use the same distance units.
export function rover(s: Studio, ground: Pose, t: number, distance: number) {
  const heading = 1.03;
  const base = yaw(ground, heading);
  s.shadow(base, 107, 142, 0.42);
  const chassis = pitch(
    move(base, 0, 24 + 0.32 * sin(distance * 0.09), 0),
    0.006 * sin(distance * 0.07),
  );
  s.box(chassis, 65, 19, 98, 5, dark, 0.32);
  s.box(move(chassis, 0, 8, 0), 68, 8.4, 93, 3.5, metal, 0.52);
  s.box(move(chassis, 0, 13, 0), 61, 4, 82, 1.6, rubber);
  for (const side of sides) {
    for (let i = 0; i < 5; i++)
      s.box(
        move(chassis, side * 25, 15, 13 + 5 * i),
        6,
        1,
        2,
        0.5,
        metal,
        0.45,
      );
  }
  s.box(move(chassis, 0, 2, 48), 61, 12, 6, 2.8, metal, 0.3);
  for (const side of sides) {
    s.box(move(chassis, side * 18, 3, 51), 17, 3.4, 1.3, 0.6, 0xd6ffff, 2);
    s.box(move(chassis, side * 33.4, 4, 0), 2, 2, 23, 0.8, cyan, 2);
    for (const end of sides) {
      const axle = move(base, side * 36, 15, end * 33);
      const wheel = roll(pitch(axle, distance / (15 * sin(heading))), PI / 2);
      s.shadow(move(base, side * 36, 0.15, end * 33), 39, 57, 0.6);
      s.drum(wheel, 13.1, 17, 2, rubber);
      const hub = move(wheel, 0, -side * 8.5, 0);
      s.drum(hub, 10, 2, 1, steel, 0.75);
      s.drum(move(hub, 0, -side, 0), 7.8, 2, 0.5, dark, 0.4);
      s.drum(move(hub, 0, -side * 2, 0), 3.4, 2, 0.5, pearl, 0.6);
      s.box(move(hub, 0, -side * 2, 6.6), 1.8, 0.7, 5, 0.3, copper, 0.6);
      for (let i = 0; i < 10; i++) {
        const radial = yaw(wheel, (i * tau) / 10);
        const roller = roll(move(radial, 0, 0, 11.85), side * end * 0.52);
        s.drum(roller, 3.15, 18.4, 2.7, 0x252834);
        if (i % 2 === 0)
          s.drum(move(radial, 0, -side * 10, 5.5), 0.95, 1, 0.25, pearl, 0.55);
      }
    }
  }
  s.drum(move(chassis, 0, 18, -4), 25, 6, 1, dark, 0.7);
  s.drum(move(chassis, 0, 22, -4), 21, 3, 0.7, steel, 0.6);
  const turret = yaw(move(chassis, 0, 24, -4), -0.69 + 0.54 * sin(t * 1.7));
  s.drum(turret, 19, 6, 1.5, dark);
  s.box(move(turret, 0, 15, 0), 23, 22, 18, 4, metal, 0.32);
  const mast = pitch(move(turret, 0, 24, 0), -0.13 + 0.14 * sin(t * 2.4));
  bearing(s, mast, 7.6, 29);
  s.box(move(mast, 0, 11, 0), 13, 27, 11, 3, dark);
  s.box(move(mast, 0, 22, 6), 17, 13, 18, 2.6, metal);
  phone(s, move(mast, 0, 22, 17), 57);
  s.box(move(turret, -21, 15, -7), 14, 25, 12, 2.6, dark);
  lens(s, move(turret, -21, 19, 0), 5.7);
}

export function arm(s: Studio, ground: Pose, t: number) {
  const cycle = (t * tau) / 7.6;
  ground = yaw(ground, -0.26);
  s.shadow(ground, 111, 89, 0.37);
  s.box(move(ground, 0, 2.3, 0), 55, 4.6, 43, 2.2, dark, 0.6);
  for (const x of sides)
    for (const z of sides)
      s.drum(move(ground, 23 * x, 4.7, 17 * z), 1.75, 1.3, 0.42, steel, 0.8);
  s.box(move(ground, 0, 12, 0), 44, 17, 34, 3.5, metal, 0.38);
  for (let i = -2; i <= 2; i++)
    s.box(move(ground, 22, 12, i * 4), 1, 9, 2, 0.4, rubber);
  s.box(move(ground, 0, 13, 17), 28, 7, 1, 1, dark);
  s.box(move(ground, 0, 13, 17.7), 15, 1.3, 0.4, 0.3, cyan, 2);
  s.drum(move(ground, 0, 22, 0), 20, 5, 1, dark, 0.52);
  s.drum(move(ground, 0, 25, 0), 17.3, 1.7, 0.4, steel, 0.8);
  // The base motor turns the entire chain. All other joints share its
  // vertical plane, with local +X pointing along the arm's reach.
  const turn = -PI / 2 + 0.63 + 0.93 * sin(cycle + 0.4);
  const swivel = yaw(move(ground, 0, 27, 0), turn);
  s.drum(swivel, 16.6, 5, 1, metal, 0.48);
  s.box(move(swivel, 0, 7, 0), 21, 15, 18, 3, dark);
  s.drum(move(swivel, 0, 2, 0), 16.9, 0.9, 0.4, copper, 0.65);
  const shoulder = 0.31 + 0.34 * cos(cycle) - 0.095 * sin(cycle * 2);
  const forearmAngle = -0.94 - 0.44 * cos(cycle + 0.42) + 0.18 * sin(cycle * 2);
  const upper = roll(move(swivel, 0, 12, 0), shoulder);
  const elbow = roll(move(upper, 0, 48, 0), forearmAngle - shoulder);
  const wrist = roll(
    move(elbow, 0, 45, 0),
    -forearmAngle - 0.12 + 0.14 * sin(cycle * 2 - 0.6),
  );
  for (const [part, length] of [
    [upper, 48],
    [elbow, 45],
  ] as const) {
    s.box(move(part, 0, length / 2, 0), 12, length, 12, 2.6, dark, 0.32);
    for (const side of sides) {
      s.box(
        move(part, 0, length / 2, side * 6.5),
        10,
        length - 3,
        2.5,
        1.2,
        metal,
        0.62,
      );
      s.box(
        move(part, 0, length / 2, side * 7.85),
        4,
        length - 16,
        0.6,
        0.28,
        rubber,
      );
    }
    bearing(s, yaw(part, PI / 2), 9.7, 19);
    for (let i = 0; i < 6; i++) {
      const hole = move(roll(part, (tau * i) / 6), 6.32, 0, 10.5);
      s.drum(pitch(hole, PI / 2), 0.84, 0.6, 0.16, dark);
    }
  }
  bearing(s, yaw(wrist, PI / 2), 7.9, 17);
  s.box(move(wrist, 10, 0, 0), 21, 9, 11, 2, dark);
  const grip = yaw(move(wrist, 20, 0, 0), PI / 2);
  s.box(move(grip, 0, 0, 5), 15, 13, 18, 2.2, metal, 0.44);
  phone(s, move(grip, 0, 0, 17), 55);
}

export function drone(s: Studio, center: Pose, t: number, bank: number) {
  const body = roll(pitch(center, 0.038 * sin(t * 2.3)), bank);
  s.box(body, 38, 14, 41, 6, metal, 0.35);
  s.box(move(body, 0, 5, 0), 42, 13, 44, 6.3, white);
  s.box(move(body, 0, 9, 0), 30, 7, 41, 3.4, pearl, 0.38);
  for (let i = -2; i <= 2; i++)
    s.box(move(body, 0, 12.6, 4 * i - 4), 17, 0.55, 2, 0.25, metal, 0.5);
  s.box(move(body, 0, 0, 20), 25, 14, 9, 4, dark);
  lens(s, move(body, 0, 0, 24), 6.1);
  for (const side of sides) {
    for (const end of sides) {
      const boom = yaw(
        move(body, side * 32, 2, end * 24),
        Math.atan2(side * 32, end * 20),
      );
      s.box(boom, 7, 6, 49, 2.6, dark, 0.54);
      s.box(move(boom, 0, 2.5, 0), 7.8, 4, 49, 1.9, pearl);
      const motor = move(body, side * 49, 4, end * 35);
      s.drum(motor, 8.1, 14, 2, dark, 0.5);
      s.drum(move(motor, 0, 5, 0), 8.4, 6, 1.3, steel, 0.8);
      s.drum(
        move(motor, 0, -4, 0),
        8.25,
        1.65,
        0.5,
        end > 0 ? cyan : 0xf68555,
        2,
      );
      s.drum(move(motor, 0, 10, 0), 3.9, 6.2, 0.9, rubber);
      s.propeller(yaw(move(motor, 0, 11, 0), side * end * 43 * t + side), 63);
    }
    const skid = roll(move(body, side * 17, -14, 0), side * 0.28);
    s.box(skid, 3, 23, 5, 1.45, dark);
    s.box(move(skid, 0, -11, 0), 4, 4, 31, 2, metal);
  }
  const mount = roll(
    move(body, 0, -10, 0),
    -bank * 0.79 + 0.046 * sin(t * 2 - 0.4),
  );
  s.drum(mount, 8, 12, 1.6, metal, 0.45);
  s.box(move(mount, 0, -12, 0), 9, 19, 9, 2, dark);
  const grip = yaw(move(mount, 0, -33, 0), 0.26 * sin(0.92 * t));
  s.box(move(grip, 0, 4, 1), 14, 30, 10, 3, dark);
  phone(s, move(grip, 0, 0, 9), 53);
}
