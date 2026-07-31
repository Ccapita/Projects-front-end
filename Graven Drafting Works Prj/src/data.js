export const NAV_LINKS = ['Work', 'Method', 'The Studio', 'Contact'];

export const VIDEO_URL =
  'https://zxdefgavgwfxastwmmjm.supabase.co/storage/v1/object/public/assets/graven.mp4';

export const BEATS = [
  {
    id: 'sheet',
    progress: [0.06, 0.28],
    side: 'left',
    kicker: '01 · THE SHEET',
    headingPre: 'A blank field.',
    headingHighlight: null,
    headingPost: '',
    sub: 'It starts with nothing but a border and a title block — the whole object still only an intention.',
    specs: [
      { label: 'SIZE', value: 'A1' },
      { label: 'MEDIUM', value: 'vellum' },
      { label: 'MARKS', value: '0' },
    ],
  },
  {
    id: 'frame',
    progress: [0.3, 0.52],
    side: 'right',
    kicker: '02 · THE FRAME',
    headingPre: 'Lines find their order.',
    headingHighlight: null,
    headingPost: '',
    sub: 'Construction lines lay down the geometry — axes, centres, and the bones the drawing will hang on.',
    specs: [
      { label: 'AXES', value: '3' },
      { label: 'TOLERANCE', value: '±0.1mm' },
      { label: 'PROJECTION', value: 'first-angle' },
    ],
  },
  {
    id: 'section',
    progress: [0.54, 0.76],
    side: 'left',
    kicker: '03 · THE SECTION',
    headingPre: 'Cut it open.',
    headingHighlight: null,
    headingPost: '',
    sub: 'A section reveals the inside — hatching, wall thickness, and how every part meets the next.',
    specs: [
      { label: 'CUT', value: 'A–A' },
      { label: 'HATCH', value: '45°' },
      { label: 'WALL', value: '2.4mm' },
    ],
  },
  {
    id: 'build',
    progress: [0.78, 1.0],
    side: 'center',
    kicker: '04 · THE BUILD',
    headingPre: 'Ready to ',
    headingHighlight: 'make',
    headingPost: '.',
    sub: 'Fully dimensioned, checked, and signed. The line becomes a thing you can hold.',
    specs: [
      { label: 'STATUS', value: 'released' },
      { label: 'CHECKED', value: 'yes' },
      { label: 'SHEETS', value: '6' },
    ],
    cta: true,
  },
];

export function getRailLabel(progress) {
  if (progress < BEATS[0].progress[0]) return 'INTRO';
  const beat = BEATS.find((b) => progress >= b.progress[0] && progress <= b.progress[1]);
  if (beat) return beat.kicker.split('·')[1]?.trim() ?? beat.kicker;
  return 'DRAFTING';
}
