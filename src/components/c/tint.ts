import type { RegionId } from '../../data/conditions';
// Version C colour-codes each body area so tiles, tags and video cards stay consistent.
export const tintOf: Record<RegionId, string> = {
  'neck-back': 'lilac', shoulder: 'sky', knee: 'peach', 'arm-hand': 'sun', foot: 'mint',
  neuro: 'lilac', lungs: 'sky', pelvic: 'peach', children: 'sun',
};
