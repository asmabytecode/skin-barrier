import type { LabelReader } from '../ports';
import { err, ok } from '../result';
import { extractComposition } from './extractComposition';

const MIN_WIDTH = 1600;
const MAX_SIDE = 2600;

async function prepare(image: Blob): Promise<HTMLCanvasElement> {
  const bitmap = await createImageBitmap(image, { imageOrientation: 'from-image' });
  const scale = Math.min(
    Math.max(1, MIN_WIDTH / bitmap.width),
    MAX_SIDE / Math.max(bitmap.width, bitmap.height),
  );
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas;
}

export function createDeviceLabelReader(): LabelReader {
  return {
    onDevice: true,
    async analyze(image) {
      try {
        const canvas = await prepare(image);
        const { createWorker } = await import('tesseract.js');
        const worker = await createWorker(['eng', 'pol'], 1, {
          workerPath: '/ocr/worker.min.js',
          corePath: '/ocr/core',
          langPath: '/ocr/lang',
          workerBlobURL: false,
        });
        try {
          const { data } = await worker.recognize(canvas);
          const text = extractComposition(data.text);
          if (text === null) return err({ code: 'NO_INGREDIENTS_FOUND' });
          return ok({
            ingredientsText: text,
            productName: null,
            brand: null,
            categoryGuess: null,
            language: 'en',
            confidence: Math.max(0, Math.min(1, data.confidence / 100)),
          });
        } finally {
          await worker.terminate();
        }
      } catch {
        return err({ code: 'UNAVAILABLE' });
      }
    },
  };
}
