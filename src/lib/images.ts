import fs from 'node:fs';
import path from 'node:path';
import { imageSize } from 'image-size';

/** Width and height of a file in public/, so the browser can reserve its space. */
export function getImageSize(src: string): { width?: number; height?: number } {
  if (!src.startsWith('/')) return {};
  try {
    const { width, height } = imageSize(fs.readFileSync(path.join(process.cwd(), 'public', src)));
    return { width, height };
  } catch {
    return {};
  }
}
