export type NeonAccent = 'violet' | 'pink' | 'cyan' | 'amber';

export const NEON_ACCENTS: readonly NeonAccent[] = ['violet', 'pink', 'cyan', 'amber'];

interface AccentStyle {
  text: string;
  dot: string;
  softBg: string;
  border: string;
  ring: string;
  glow: string;
  solid: string;
}

export const accentStyles: Record<NeonAccent, AccentStyle> = {
  violet: {
    text: 'text-neon-violet',
    dot: 'bg-neon-violet',
    softBg: 'bg-neon-violet/15',
    border: 'border-neon-violet/60',
    ring: 'focus-visible:ring-neon-violet',
    glow: 'shadow-[0_0_24px_-4px_rgba(168,85,247,0.65)]',
    solid: 'bg-neon-violet text-abyss'
  },
  pink: {
    text: 'text-neon-pink',
    dot: 'bg-neon-pink',
    softBg: 'bg-neon-pink/15',
    border: 'border-neon-pink/60',
    ring: 'focus-visible:ring-neon-pink',
    glow: 'shadow-[0_0_24px_-4px_rgba(236,72,153,0.65)]',
    solid: 'bg-neon-pink text-abyss'
  },
  cyan: {
    text: 'text-neon-cyan',
    dot: 'bg-neon-cyan',
    softBg: 'bg-neon-cyan/15',
    border: 'border-neon-cyan/60',
    ring: 'focus-visible:ring-neon-cyan',
    glow: 'shadow-[0_0_24px_-4px_rgba(6,182,212,0.65)]',
    solid: 'bg-neon-cyan text-abyss'
  },
  amber: {
    text: 'text-neon-amber',
    dot: 'bg-neon-amber',
    softBg: 'bg-neon-amber/15',
    border: 'border-neon-amber/60',
    ring: 'focus-visible:ring-neon-amber',
    glow: 'shadow-[0_0_24px_-4px_rgba(245,158,11,0.65)]',
    solid: 'bg-neon-amber text-abyss'
  }
};

export function accentAt(index: number): NeonAccent {
  return NEON_ACCENTS[index % NEON_ACCENTS.length];
}
