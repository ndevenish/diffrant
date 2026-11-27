export interface ImageMetadata {
  panel_distance_mm: number;
  beam_center: [number, number];
  pixel_size: number;
  panel_size_fast_slow: [number, number]; // [width, height]
  image_depth: 8 | 16 | 32;
  trusted_range_max: number;
  beam_energy_kev?: number;
}

export interface ImageData extends RawImageData, Omit<ImageMetadata, 'image_depth'> {}

export interface ViewerState {
  pan: { x: number; y: number }; // image coords at canvas center
  zoom: number; // canvas pixels per image pixel (1 = 1:1)
  exposureMin: number; // raw value mapped to black
  exposureMax: number; // raw value mapped to white
  colormap: ColormapName;
  downsampleMode: 'average' | 'max';
  showMask: boolean; // true = red overlay on masked pixels, false = white
  showResolutionRings: boolean; // true = draw red dashed rings at 1–5 Å
}

export type ColormapName = 'grayscale' | 'inverse' | 'heat' | 'rainbow';

export interface DiffrantViewerProps {
  imageData: ImageData;
  viewerState: ViewerState;
  onViewerStateChange: (state: ViewerState) => void;
}

export interface DiffrantProps {
  metadataUrl: string;
  imageUrl: string;
  imageNumber: number;
  viewerState: ViewerState;
  onViewerStateChange: (state: ViewerState) => void;
  /** Increment to trigger an auto-exposure calculation on the current image. */
  autoExposureTrigger?: number;
}

export interface RawImageData {
  data: Uint8Array | Uint16Array | Uint32Array | Float32Array;
  width: number;
  height: number;
  depth: 8 | 16 | 32;
}

export interface CursorInfo {
  fast: number; // x pixel coordinate
  slow: number; // y pixel coordinate
  value: number;
  resolution_angstrom?: number; // d-spacing resolution at this pixel
}

export interface SeriesInfo {
  name: string;
  frameCount: number;
}

export type SeriesFrameUrlResolver = (frameNumber: number) => { metadataUrl: string; imageUrl: string };

export interface SeriesViewerProps {
  seriesInfo: SeriesInfo;
  getFrameUrls: SeriesFrameUrlResolver;
  currentFrame: number;
  onFrameChange: (frame: number) => void;
  viewerState: ViewerState;
  onViewerStateChange: (state: ViewerState) => void;
  autoExposureTrigger?: number;
  /** Frames to step between with their own buttons, e.g. those with a hit or an
   * indexing solution. Need not be sorted; frames out of range are ignored. */
  markedFrames?: number[];
  /** What the marked frames are, for the navigator and button tooltips. */
  markedLabel?: string;
}
