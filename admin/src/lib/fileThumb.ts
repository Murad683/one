/**
 * Small previews of files picked on this computer, for the carousel order grid.
 *
 * A phone photo shown as-is takes ~50 MB of memory once decoded, even in a small tile, so each
 * file is drawn once into a ~320 px image and only that small copy is kept. A video gives one
 * frame the same way; the video itself is released right after. At most 3 files are read at a
 * time. The caller revokes the returned blob URL when the tile goes away.
 */

const THUMB_EDGE = 320;
const MAX_CONCURRENT = 3;

let running = 0;
const waiting: Array<() => void> = [];

const withSlot = async <T,>(task: () => Promise<T>): Promise<T> => {
  if (running >= MAX_CONCURRENT) await new Promise<void>((resolve) => waiting.push(resolve));
  running += 1;
  try {
    return await task();
  } finally {
    running -= 1;
    waiting.shift()?.();
  }
};

const canvasToUrl = (canvas: HTMLCanvasElement): Promise<string | null> =>
  new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob ? URL.createObjectURL(blob) : null), 'image/webp', 0.8);
  });

/** Draws `source` (width × height) into a canvas whose longest edge is THUMB_EDGE. */
const drawSmall = (source: CanvasImageSource, width: number, height: number): HTMLCanvasElement | null => {
  if (!width || !height) return null;
  const scale = Math.min(1, THUMB_EDGE / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
};

const imageThumb = async (file: File): Promise<string | null> => {
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = drawSmall(bitmap, bitmap.width, bitmap.height);
    return canvas ? await canvasToUrl(canvas) : null;
  } finally {
    bitmap.close();
  }
};

const videoThumb = (file: File): Promise<string | null> =>
  new Promise((resolve) => {
    const src = URL.createObjectURL(file);
    const video = document.createElement('video');
    let done = false;
    const finish = (url: string | null) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      video.removeAttribute('src');
      video.load(); // releases the decoder
      URL.revokeObjectURL(src);
      resolve(url);
    };
    // A file the browser cannot play never fires its events: give up instead of holding a slot.
    const timer = setTimeout(() => finish(null), 15000);
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.onloadedmetadata = () => {
      video.currentTime = Math.min(0.5, (video.duration || 1) / 2);
    };
    video.onseeked = () => {
      const canvas = drawSmall(video, video.videoWidth, video.videoHeight);
      if (!canvas) return finish(null);
      void canvasToUrl(canvas).then(finish);
    };
    video.onerror = () => finish(null);
    video.src = src;
  });

/** A small preview (blob URL) of a local image or video, or null when the browser cannot read it (e.g. HEIC). */
export const makeLocalThumb = (file: File, kind: 'image' | 'video'): Promise<string | null> =>
  withSlot(async () => {
    try {
      return kind === 'image' ? await imageThumb(file) : await videoThumb(file);
    } catch {
      return null;
    }
  });
