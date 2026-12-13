export const WAVE_TILE = { width: 180, height: 640 } as const;

const STEP = 8;
const SWAY = 34;
const TURN = 2 * Math.PI;

function stripe(index: number, shift: number): string {
  const center = 30 + index * 60 + shift;
  const phase = 0.35 * Math.sin((TURN * index) / 3);
  const left: string[] = [];
  const right: string[] = [];
  for (let y = 0; y <= WAVE_TILE.height; y += STEP) {
    const angle = (TURN * y) / WAVE_TILE.height + phase;
    const x = center + SWAY * Math.sin(angle);
    const half = 9 + 4 * Math.cos(angle + index);
    left.push(`${(x - half).toFixed(1)} ${y}`);
    right.unshift(`${(x + half).toFixed(1)} ${y}`);
  }
  return `M${[...left, ...right].join('L')}Z`;
}

export const WAVE_PATHS: readonly string[] = [-WAVE_TILE.width, 0, WAVE_TILE.width].flatMap(
  (shift) => [0, 1, 2].map((index) => stripe(index, shift)),
);
