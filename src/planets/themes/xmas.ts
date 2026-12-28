import { Vector3 } from 'three';
import type { Layer, PlanetTheme, Relief } from './Relief';

// Each settlement has a tree square, three cottages and a nearby frozen pond.
const snow = ['#dce7ff', '#afc0e2', '#cdd9f7', '#9fadd9'];
const gold = '#ffcc72';
const districts = [
  { walls: ['#b77f57', '#cc8794', '#8d7861'], roof: '#af5f54', lights: ['#ffcc72', '#f48cab', '#80b6a2'], paving: '#c49c73', members: 5 },
  { walls: ['#8c79ba', '#798bb8', '#ab729b'], roof: '#7755a1', lights: ['#c6a1f9', '#85d9ff', '#f1abdf'], paving: '#ac8bc8', members: 5 },
  { walls: ['#786b61', '#545f85', '#b48283'], roof: '#3a5556', lights: ['#b0df85', '#ffb5ca', '#ffcc72'], paving: '#8eaa93', members: 4 },
] as const;
type District = (typeof districts)[number];

function frame(p: Vector3, base: number, angle: number) {
  const x = new Vector3(0, 1, 0).cross(p);
  if (x.lengthSq() < 0.001) x.set(1, 0, 0).cross(p);
  x.normalize().applyAxisAngle(p, angle);
  const z = x.clone().cross(p);
  const origin = p.clone().multiplyScalar(base);
  return (a: number, b: number, c: number) =>
    origin.clone().addScaledVector(x, a).addScaledVector(p, b).addScaledVector(z, c);
}

type Local = ReturnType<typeof frame>;
type Vertex = [number, number, number];

function panel(world: Relief, at: Local, corners: Vertex[], color: string) {
  const vertices = corners.map((p) => at(...p));
  for (let i = 1; i + 1 < vertices.length; i++)
    world.triangle(vertices[0]!, vertices[i]!, vertices[i + 1]!, color);
}

// Extrude a counterclockwise profile as seen from the front (+z).
function prism(
  world: Relief,
  at: Local,
  profile: [number, number][],
  depth: number,
  color: string,
  sides = color,
) {
  const front = profile.map(([x, y]): Vertex => [x, y, depth]);
  const back = profile.map(([x, y]): Vertex => [x, y, -depth]);
  panel(world, at, front, color);
  panel(world, at, back.slice().reverse(), color);
  for (let i = 0; i < profile.length; i++) {
    const j = (i + 1) % profile.length;
    panel(world, at, [front[i]!, back[i]!, back[j]!, front[j]!], sides);
  }
}

function cottage(world: Relief, p: Vector3, base: number, angle: number, size: number, district: District) {
  const local = frame(p, base, angle);
  const at: Local = (x, y, z) => local(x * size, y * size, z * size);
  const wall = district.walls[Math.floor(world.random() * 3)]!;
  prism(world, at, [[-.072, 0], [.072, 0], [.072, .115], [-.072, .115]], .056, wall);
  prism(world, at, [[-.089, .107], [.089, .107], [0, .198]], .071, district.roof, district.roof);
  // Two thick snow caps offset from the pitched roof; the red eaves remain visible.
  prism(world, at, [[-.057, .154], [0, .211], [0, .225], [-.054, .170]], .074, snow[0]!, snow[1]!);
  prism(world, at, [[0, .211], [.057, .154], [.054, .170], [0, .225]], .074, snow[0]!, snow[2]!);

  for (const sign of [-1, 1]) {
    // Warm panes on both end walls, with a dark surround and crossbar.
    for (const center of [-.036, .036]) {
      const window = (half: number, low: number, high: number, z: number, color: string) => {
        const corners: Vertex[] = [
          [center - half, low, z * sign], [center + half, low, z * sign],
          [center + half, high, z * sign], [center - half, high, z * sign],
        ];
        panel(world, at, sign > 0 ? corners : corners.reverse(), color);
      };
      window(.023, .035, .093, .057, '#4d344a');
      window(.017, .043, .084, .058, gold);
      window(.017, .061, .065, .059, '#82546a');
    }
    const side: Vertex[] = [
      [.073 * sign, .048, -.027], [.073 * sign, .048, .027],
      [.073 * sign, .089, .027], [.073 * sign, .089, -.027],
    ];
    panel(world, at, sign < 0 ? side : side.reverse(), gold);
  }
  // Chimney rises through the roof near its ridge.
  const chimney: Local = (x, y, z) => at(x + .033, y, z - .024);
  prism(world, chimney, [[-.015, .155], [.015, .155], [.015, .234], [-.015, .234]], .015, '#6d455d');
  prism(world, chimney, [[-.018, .23], [.018, .23], [.018, .243], [-.018, .243]], .018, snow[0]!);
}

function pine(world: Relief, p: Vector3, base: number, size: number, district?: District) {
  world.spire(p, base, .022 * size, 5, [
    { height: .082 * size, width: .019 * size, colors: ['#75515b'] },
  ]);
  for (let i = 0; i < 3; i++) {
    const y = base + (.041 + i * .067) * size;
    const w = (.081 - i * .017) * size * (district ? 1.45 : 1.18);
    const bands: Layer[] = [
      { height: .018 * size, width: w, colors: ['#153e4a', '#21575a'] },
      { height: .062 * size, width: w * .69, colors: ['#28736b', '#366b70'] },
      { height: .103 * size, width: w * .30, colors: ['#26685f', '#3e8272'] },
      { height: .14 * size, width: 0, colors: [snow[0]!, snow[2]!] },
    ];
    world.spire(p, y, w * .4, 6, bands);
    if (!district) continue;
    const local = frame(p, y, i * .72);
    for (let j = 0; j < 5; j++) {
      const a = j * Math.PI * 2 / 5;
      world.stone(
        local(Math.cos(a) * w * .84, .043 * size, Math.sin(a) * w * .84),
        .018 * size, district.lights[(j + i) % district.lights.length]!,
      );
    }
  }
  if (!district) return;
  // A bevelled five-point star, visible from either side of the tree.
  const at = frame(p, base + .34 * size, .3);
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = Math.PI / 2 + i * Math.PI / 5;
    const r = (i % 2 === 0 ? .045 : .021) * size;
    return at(Math.cos(a) * r, Math.sin(a) * r, 0);
  });
  for (let i = 0; i < points.length; i++) {
    const j = (i + 1) % points.length;
    world.triangle(points[i]!, points[j]!, at(0, 0, .012 * size), gold);
    world.triangle(points[j]!, points[i]!, at(0, 0, -.012 * size), '#ffebac');
  }
}

// A visible district crest on a circular stage, laid on the curved terrain.
function emblem(world: Relief, p: Vector3, base: number, group: number) {
  const local = frame(p, base, .35);
  const at: Local = (x, y, z) => local(x, z, -y);
  const polygon = (count: number, r: number, color: string, z: number, x = 0, y = 0) => {
    const profile: [number, number][] = Array.from({ length: count }, (_, i) => {
      const a = Math.PI / 2 + i * Math.PI * 2 / count;
      return [x + Math.cos(a) * r, y + Math.sin(a) * r];
    });
    const shifted: Local = (a, b, c) => at(a, b, c + z);
    prism(world, shifted, profile, .009, color);
  };
  polygon(12, .135, '#d5e2f8', 0);
  polygon(12, .117, ['#6e594b', '#63578a', '#415b58'][group]!, .015);
  if (group === 0) {
    polygon(6, .087, '#d49b49', .029);
    polygon(6, .063, '#ffe4a0', .05);
    polygon(6, .035, '#6b9e80', .071);
  } else if (group === 1) {
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5;
      polygon(6, .039, '#c5a5f3', .029, Math.cos(a) * .047, Math.sin(a) * .047);
    }
    polygon(8, .032, '#f9b8df', .05);
  } else {
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 6;
      const b = (i + 1) * Math.PI / 6;
      panel(world, at, [
        [0, -.044, .031],
        [.105 * Math.cos(a), .105 * Math.sin(a) - .044, .031],
        [.105 * Math.cos(b), .105 * Math.sin(b) - .044, .031],
      ], i % 2 ? '#e8abc7' : '#c9e3b7');
    }
    polygon(6, .018, gold, .043, 0, -.044);
  }
}

export const xmas: PlanetTheme = (world) => {
  const phase = world.random() * 2 * Math.PI;
  const squares = Array.from({ length: 3 }, (_, i) => {
    const angle = phase + i * Math.PI * 2 / 3;
    return new Vector3(Math.cos(angle), i === 1 ? -.22 : .20, Math.sin(angle)).normalize();
  });
  const ponds = squares.map((p) => world.offset(p, 1.5, .57));
  const distance = (p: Vector3, sites: Vector3[]) => Math.min(...sites.map((q) => p.distanceTo(q)));
  const height = (p: Vector3) => {
    const plaza = distance(p, squares);
    const pond = distance(p, ponds);
    if (pond < .28) return .967 + pond * .055;
    return 1.012 + (world.noise(p, 3.8) - .5) * .087 * Math.min(1, plaza * 2.2);
  };

  world.shell(10, height, (p) => {
    const pond = distance(p, ponds);
    if (pond < .22) return '#688fce';
    if (pond < .30) return '#a0c7ee';
    const plaza = distance(p, squares);
    if (plaza < .39) {
      const district = districts[squares.findIndex((q) => p.distanceTo(q) === plaza)]!;
      if (plaza < .17 || Math.abs(plaza - .31) < .035) return district.paving;
      return ['#d8d9ec', '#d6cdec', '#d3e1d8'][districts.indexOf(district)]!;
    }
    return snow[Math.min(3, Math.floor(world.noise(p, 9) * 4))]!;
  });

  for (const p of ponds) {
    const center = world.offset(p, .7, .032).multiplyScalar(.989);
    const rim = Array.from({ length: 20 }, (_, i) =>
      world.offset(p, i * Math.PI / 10, .205).multiplyScalar(.99),
    );
    for (let i = 0; i < rim.length; i++) {
      world.triangle(center, rim[i]!, rim[(i + 1) % rim.length]!,
        i % 7 === 0 ? '#83c9ef' : i % 3 === 0 ? '#6f9ed0' : '#658ec6');
    }
  }
  // Shared Christmas landmark on the north pole.
  const north = new Vector3(0, 1, 0);
  pine(world, north, height(north) - .02, 1.08, {
    ...districts[0],
    lights: ['#ffcc72', '#f48cab', '#80b6a2'],
  });
  for (const [index, p] of squares.entries()) {
    const district = districts[index]!;
    pine(world, p, height(p) - .018, 1.06, district);
    const crest = world.offset(p, -1.15, .48);
    emblem(world, crest, height(crest) + .008, index);
    for (let i = 0; i < 4; i++) {
      const angle = i * Math.PI * 2 / 4 + .28;
      const house = world.offset(p, angle, .29);
      cottage(world, house, height(house) - .022, angle, 1.04 + world.random() * .12, district);
    }
    // One lantern for each member (5 / 5 / 4). Space them inside the cottage ring.
    for (let i = 0; i < district.members; i++) {
      const lamp = world.offset(p, i * Math.PI * 2 / district.members + .12, .16);
      world.spire(lamp, height(lamp) - .018, .012, 5, [
        { height: .061, width: .012, colors: ['#72516c'] },
        { height: .086, width: .019, colors: [district.lights[i % 3]!] },
        { height: .1, width: 0, colors: [snow[0]!] },
      ]);
    }
  }
  world.sites(27, (p) => {
    if (p.y > .90 || distance(p, squares) < .53 || distance(p, ponds) < .33) return;
    pine(world, p, height(p) - .022, .46 + world.random() * .36);
  });
  // The violet ice crystals echo the illuminated scenery of the village.
  world.sites(32, (p) => {
    if (p.y > .90 || distance(p, squares) < .57 || distance(p, ponds) < .30) return;
    const h = .075 + world.random() * .065;
    world.spire(p, height(p) - .025, .035, 5, [
      { height: h * .64, width: .031, colors: ['#8875bd', '#b4a3e7', '#91c6e8'] },
      { height: h, width: 0, colors: ['#d6d7ff', '#a5e4ff'] },
    ], .18);
  });
};
