import type { RawImageData } from '../types';

/**
 * Downsample a block of pixels starting at (startX, startY) with the given block size.
 * Returns the representative raw value for the block.
 */
export function downsampleBlock(
  imageData: RawImageData,
  startX: number,
  startY: number,
  blockSize: number,
  mode: 'average' | 'max',
  trustedMax: number,
  showMask = false,
): number {
  const { data, width, height } = imageData;
  const endX = Math.min(startX + blockSize, width);
  const endY = Math.min(startY + blockSize, height);

  if (mode === 'max') {
    let maxVal = -1;
    let anyMasked = false;
    for (let y = startY; y < endY; y++) {
      const rowOffset = y * width;
      for (let x = startX; x < endX; x++) {
        const val = data[rowOffset + x];
        if (val > trustedMax) anyMasked = true;
        else if (val > maxVal) maxVal = val;
      }
    }
    // All pixels masked, or (when showing the mask) any → above trustedMax so
    // the pipeline renders the block as mask
    return maxVal >= 0 && !(showMask && anyMasked) ? maxVal : trustedMax + 1;
  }

  // average mode
  let sum = 0;
  let count = 0;
  for (let y = startY; y < endY; y++) {
    const rowOffset = y * width;
    for (let x = startX; x < endX; x++) {
      const val = data[rowOffset + x];
      if (val <= trustedMax) {
        sum += val;
        count++;
      }
    }
  }
  // All pixels masked → return above trustedMax so pipeline renders as mask
  return count > 0 ? Math.round(sum / count) : trustedMax + 1;
}
