export type PmuSuit = 'spade' | 'heart' | 'diamond' | 'club';
export type PmuColor = 'red' | 'black';

export const PMU_SUITS: readonly PmuSuit[] = ['spade', 'heart', 'diamond', 'club'];
export const PMU_COLORS: readonly PmuColor[] = ['red', 'black'];

export type PmuBetTarget = { kind: 'suit'; suit: PmuSuit } | { kind: 'color'; color: PmuColor };

/** Number of sips (1 to 9) or a bottoms-up. */
export type PmuStake = number | 'cul-sec';

export const PMU_SIP_STAKES: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export interface PmuPlacedBet {
  playerId: string;
  playerName: string;
  target: PmuBetTarget;
  stake: PmuStake;
}

interface SuitMeta {
  symbol: string;
  label: string;
  color: PmuColor;
}

export const suitMeta: Record<PmuSuit, SuitMeta> = {
  spade: { symbol: '♠', label: 'Pique', color: 'black' },
  heart: { symbol: '♥', label: 'Cœur', color: 'red' },
  diamond: { symbol: '♦', label: 'Carreau', color: 'red' },
  club: { symbol: '♣', label: 'Trèfle', color: 'black' }
};

export const colorMeta: Record<PmuColor, { label: string; suits: readonly [PmuSuit, PmuSuit] }> = {
  red: { label: 'Rouge', suits: ['heart', 'diamond'] },
  black: { label: 'Noir', suits: ['spade', 'club'] }
};

export const colorTextClass: Record<PmuColor, string> = {
  red: 'text-neon-pink',
  black: 'text-zinc-50'
};

export const colorTokenClass: Record<PmuColor, string> = {
  red: 'bg-neon-pink text-abyss',
  black: 'bg-zinc-100 text-abyss'
};

export function isSameTarget(a: PmuBetTarget | null, b: PmuBetTarget | null): boolean {
  if (!a || !b || a.kind !== b.kind) return false;
  return a.kind === 'suit' ? a.suit === (b as typeof a).suit : a.color === (b as typeof a).color;
}

export function targetKey(target: PmuBetTarget): string {
  return target.kind === 'suit' ? `suit:${target.suit}` : `color:${target.color}`;
}

export function targetLabel(target: PmuBetTarget): string {
  return target.kind === 'suit' ? suitMeta[target.suit].label : colorMeta[target.color].label;
}

export function formatStake(stake: PmuStake): string {
  if (stake === 'cul-sec') return 'Cul Sec';
  return `${stake} gorgée${stake > 1 ? 's' : ''}`;
}

export type PmuQuantity = { unit: 'sips'; count: number } | { unit: 'cul-sec'; count: number };

export type PmuLastRankRule = 'none' | 'penultimate' | 'last';

export function getPmuLastRankRule(rank: number, rankingSize: number): PmuLastRankRule {
  if (rankingSize < 2) return 'none';
  if (rank === rankingSize) return 'last';
  if (rank === rankingSize - 1) return 'penultimate';
  return 'none';
}

export function calculatePmuPenalty(stake: PmuStake, rank: number, rankingSize: number, hardcore = false): PmuQuantity | null {
  if (!hardcore) return null;
  const rule = getPmuLastRankRule(rank, rankingSize);
  if (rule === 'none') return null;

  const multiplier = rule === 'last' ? 2 : 1;
  if (stake === 'cul-sec') return { unit: 'cul-sec', count: multiplier };
  return { unit: 'sips', count: stake * multiplier };
}

export function formatQuantity(quantity: PmuQuantity): string {
  const plural = quantity.count > 1 ? 's' : '';
  return quantity.unit === 'cul-sec'
    ? `${quantity.count} Cul Sec${plural}`
    : `${quantity.count} gorgée${plural}`;
}
