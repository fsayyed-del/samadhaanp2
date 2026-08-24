/**
 * State code normalization and display formatting utilities.
 * Client-safe (no Node.js/PostgreSQL dependencies).
 */

export function normalizeStateCode(state?: string | null): string {
  if (!state) return '';
  const s = state.toLowerCase().trim().replace(/[\s-]+/g, '_');
  if (s === 'gj' || s === 'guj' || s === 'gujarat') return 'gujarat';
  if (s === 'mh' || s === 'mah' || s === 'maharashtra' || s === 'mumbai') return 'maharashtra';
  if (s === 'mp' || s === 'madhya_pradesh' || s === 'madhyapradesh') return 'madhya_pradesh';
  if (s === 'uk' || s === 'uttarakhand' || s === 'uttaranchal') return 'uttarakhand';
  if (s === 'mz' || s === 'mizoram') return 'mizoram';
  if (s === 'mn' || s === 'manipur') return 'manipur';
  return s;
}

export function formatStateDisplayName(stateCode: string): string {
  const norm = normalizeStateCode(stateCode);
  switch (norm) {
    case 'gujarat':
      return 'Gujarat';
    case 'maharashtra':
      return 'Maharashtra';
    case 'madhya_pradesh':
      return 'Madhya Pradesh';
    case 'uttarakhand':
      return 'Uttarakhand';
    case 'mizoram':
      return 'Mizoram';
    case 'manipur':
      return 'Manipur';
    default:
      return stateCode.charAt(0).toUpperCase() + stateCode.slice(1);
  }
}
