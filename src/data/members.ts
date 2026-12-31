import type { Member, MemberSlug, PoseInfo } from '../types';

const STRIP_W = 294;
const STRIP_H = 1414;
const PANEL_X = 14;
const PANEL_W = 270;
const PANEL_H = 337;
const PANEL_Y_STARTS = [14, 364, 714, 1064] as const;

function buildStripPoses(
  slug: MemberSlug,
  stripImage: string,
  specs: [
    { label: string; cue: string; focusY: number },
    { label: string; cue: string; focusY: number },
    { label: string; cue: string; focusY: number },
    { label: string; cue: string; focusY: number },
  ]
): [PoseInfo, PoseInfo, PoseInfo, PoseInfo] {
  return specs.map((spec, idx) => {
    const syBase = PANEL_Y_STARTS[idx];
    const cropSize = PANEL_W; // 270x270 square crop inside 270x337 panel
    const sy = syBase + Math.round((PANEL_H - cropSize) * spec.focusY);

    return {
      index: idx + 1,
      label: spec.label,
      cue: spec.cue,
      imagePath: `/members/${slug}/pose${idx + 1}.jpg`,
      stripImage,
      stripCrop: {
        stripWidth: STRIP_W,
        stripHeight: STRIP_H,
        sx: PANEL_X,
        sy,
        sw: cropSize,
        sh: cropSize,
      },
    };
  }) as [PoseInfo, PoseInfo, PoseInfo, PoseInfo];
}

export const MEMBERS: Member[] = [
  {
    slug: 'martin',
    name: 'Martin',
    cardImage: '/assets/aistudio/image_e278c5ed.png',
    cardObjectClass: 'object-top',
    poses: buildStripPoses(
      'martin',
      '/assets/aistudio/Screenshot_2026-12-31_at_10.05.41_63f50a30.png',
      [
        { label: 'Tilted Smile', cue: 'Tilt your head with a bright smile', focusY: 0.2 },
        { label: 'Hand by Ear', cue: 'Turn slightly and raise one hand', focusY: 0.25 },
        { label: 'Reach Forward', cue: 'Reach toward the camera playfully', focusY: 0.35 },
        { label: 'Shy Cover', cue: 'Cover one eye with your hand', focusY: 0.45 },
      ]
    ),
    accentHex: '#0f6b66',
    cardTone: 'from-[#d7e2e3] to-[#b5ccce]',
  },
  {
    slug: 'seonghyeon',
    name: 'Seonghyeon',
    cardImage: '/assets/aistudio/image_e4015958.png',
    cardObjectClass: 'object-top',
    poses: buildStripPoses(
      'seonghyeon',
      '/assets/aistudio/Screenshot_2026-12-31_at_10.06.14_2be7d82b.png',
      [
        { label: 'Playful Shock', cue: 'Rest one hand on your cheek', focusY: 0.2 },
        { label: 'Calm Gaze', cue: 'Look straight at the lens calmly', focusY: 0.28 },
        { label: 'Cool Pose', cue: 'Rest one finger under your nose', focusY: 0.35 },
        { label: 'Big Grin', cue: 'Lean in with a big grin', focusY: 0.38 },
      ]
    ),
    accentHex: '#12736d',
    cardTone: 'from-[#dfe5e4] to-[#bfd0cf]',
  },
  {
    slug: 'keonho',
    name: 'Keonho',
    cardImage: '/assets/aistudio/image_10e65c7b.png',
    cardObjectClass: 'object-top',
    poses: buildStripPoses(
      'keonho',
      '/assets/aistudio/Screenshot_2026-12-31_at_10.05.22_b29d403e.png',
      [
        { label: 'Close Profile', cue: 'Bring your hand near your chin', focusY: 0.3 },
        { label: 'Cheek Touch', cue: 'Frame your cheek with your fingers', focusY: 0.4 },
        { label: 'Side Gaze', cue: 'Turn into a sharp side profile', focusY: 0.28 },
        { label: 'Front Look', cue: 'Look forward with a cool stare', focusY: 0.45 },
      ]
    ),
    accentHex: '#0d5e59',
    cardTone: 'from-[#d3dde0] to-[#afc4c8]',
  },
  {
    slug: 'juhoon',
    name: 'Juhoon',
    cardImage: '/assets/aistudio/image_7cbbde17.png',
    cardObjectClass: 'object-center',
    poses: buildStripPoses(
      'juhoon',
      '/assets/aistudio/Screenshot_2026-12-31_at_10.04.39_6997b4bc.png',
      [
        { label: 'Hand on Face', cue: 'Frame one eye with your hand', focusY: 0.25 },
        { label: 'Bright Smile', cue: 'Look up with a relaxed smile', focusY: 0.3 },
        { label: 'Hair Sweep', cue: 'Brush your hair and glance aside', focusY: 0.2 },
        { label: 'Camera Hold', cue: 'Reach forward like holding the lens', focusY: 0.25 },
      ]
    ),
    accentHex: '#147a74',
    cardTone: 'from-[#dce4e5] to-[#b7cdcf]',
  },
  {
    slug: 'mak-rin',
    name: 'Mak Rin',
    cardImage: '/assets/aistudio/IMAGE_2026-12-31_10_13_47_2242aa81.jpg',
    cardObjectClass: 'object-center',
    poses: [
      {
        index: 1,
        label: 'Crew Selfie',
        cue: 'Match the cool selfie pose',
        imagePath: '/assets/aistudio/IMAGE_2026-12-31_10_19_50_83376740.jpg',
        objectClassName: 'object-[center_35%]',
        cropAlignX: 0.5,
        cropAlignY: 0.35,
      },
      {
        index: 2,
        label: 'Scooter Side',
        cue: 'Casual selfie with a nod',
        imagePath: '/assets/aistudio/IMAGE_2026-12-31_10_19_54_7ff9b9b1.jpg',
        objectClassName: 'object-[22%_center]',
        cropAlignX: 0.22,
        cropAlignY: 0.5,
      },
      {
        index: 3,
        label: 'Cozy Hat',
        cue: 'Give a soft close-up look',
        imagePath: '/assets/aistudio/IMAGE_2026-12-31_10_28_49_cbad7f6b.jpg',
        objectClassName: 'object-[center_58%]',
        cropAlignX: 0.5,
        cropAlignY: 0.58,
      },
      {
        index: 4,
        label: 'Mirror Peace',
        cue: 'Flash a calm peace sign',
        imagePath: '/assets/aistudio/IMAGE_2026-12-31_10_28_56_4d45ad26.jpg',
        objectClassName: 'object-center',
        cropAlignX: 0.5,
        cropAlignY: 0.5,
      },
    ],
    accentHex: '#0b5450',
    cardTone: 'from-[#d5e1e2] to-[#b1c9cb]',
  },
];

export const GROUP_IMAGE_PATH = '/assets/aistudio/image_b337a7d1.png';
