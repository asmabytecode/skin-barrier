import type { DecodedImage, ImageDeps } from './resizeImage';

type Decoded = DecodedImage & { readonly bitmap: ImageBitmap };

export const browserImageDeps: ImageDeps = {
  async decode(file) {
    try {
      const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
      return {
        width: bitmap.width,
        height: bitmap.height,
        bitmap,
        release: () => bitmap.close(),
      } satisfies Decoded;
    } catch {
      return null;
    }
  },

  async encode(image, width, height, quality) {
    const bitmap = (image as Decoded).bitmap;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) return null;
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    context.drawImage(bitmap, 0, 0, width, height);
    return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
  },
};
