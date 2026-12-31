export type Screen = 'home' | 'bias' | 'camera' | 'review' | 'background' | 'save';

export type MemberSlug = 'martin' | 'seonghyeon' | 'keonho' | 'juhoon' | 'mak-rin';

export interface StripCropRect {
  stripWidth: number;
  stripHeight: number;
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

export interface PoseInfo {
  index: number; // 1..4
  label: string;
  cue: string;
  imagePath: string;
  stripImage?: string;
  stripCrop?: StripCropRect;
  objectClassName?: string;
  cropAlignX?: number; // 0..1 for canvas object-cover export
  cropAlignY?: number; // 0..1 for canvas object-cover export
}

export interface Member {
  slug: MemberSlug;
  name: string;
  cardImage: string;
  cardObjectClass?: string;
  poses: [PoseInfo, PoseInfo, PoseInfo, PoseInfo];
  accentHex: string;
  cardTone: string;
}

export type BackgroundCategory = 'solid' | 'pattern';

export interface StripBackground {
  id: string;
  name: string;
  category: BackgroundCategory;
  isDark: boolean;
  frameBorderColor: string;
  cellBorderColor: string;
  textColor: string;
  mutedTextColor: string;
  swatchStyle: {
    background: string;
    backgroundSize?: string;
  };
  stripStyle: {
    background: string;
    backgroundSize?: string;
  };
}
