import { err, ok, type Result } from '../result';

export const MAX_SIDE = 1600;
export const JPEG_QUALITY = 0.8;
export const MAX_BYTES = 1_500_000;

const FALLBACKS: readonly (readonly [number, number])[] = [
  [0.7, 1600],
  [0.6, 1400],
  [0.5, 1200],
  [0.5, 1000],
];

export type ImageError = {
  readonly code: 'NOT_AN_IMAGE' | 'UNREADABLE' | 'TOO_BIG';
};

export type DecodedImage = {
  readonly width: number;
  readonly height: number;
  release(): void;
};

export interface ImageDeps {
  decode(file: Blob): Promise<DecodedImage | null>;
  encode(image: DecodedImage, width: number, height: number, quality: number): Promise<Blob | null>;
}

export function fitSize(
  width: number,
  height: number,
  maxSide: number,
): { width: number; height: number } {
  const longer = Math.max(width, height);
  if (longer <= maxSide) return { width, height };
  const scale = maxSide / longer;
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

export async function resizeImage(file: Blob, deps: ImageDeps): Promise<Result<Blob, ImageError>> {
  if (!file.type.startsWith('image/')) return err({ code: 'NOT_AN_IMAGE' });

  const image = await deps.decode(file);
  if (!image || image.width < 1 || image.height < 1) return err({ code: 'UNREADABLE' });

  try {
    const attempts: readonly (readonly [number, number])[] = [
      [JPEG_QUALITY, MAX_SIDE],
      ...FALLBACKS,
    ];
    let produced = false;
    for (const [quality, side] of attempts) {
      const size = fitSize(image.width, image.height, side);
      const blob = await deps.encode(image, size.width, size.height, quality);
      if (!blob) continue;
      produced = true;
      if (blob.size <= MAX_BYTES) return ok(blob);
    }
    return err({ code: produced ? 'TOO_BIG' : 'UNREADABLE' });
  } finally {
    image.release();
  }
}
