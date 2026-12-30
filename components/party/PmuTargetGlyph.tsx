import clsx from 'clsx';
import { colorMeta, colorTextClass, suitMeta, type PmuBetTarget } from './pmu';

export interface PmuTargetGlyphProps {
  target: PmuBetTarget;
  className?: string;
}

/** Visual symbol of a bet target: one suit, or the pair of suits of a color. */
export default function PmuTargetGlyph({ target, className }: PmuTargetGlyphProps) {
  if (target.kind === 'suit') {
    const meta = suitMeta[target.suit];
    return (
      <span aria-hidden="true" className={clsx('leading-none', colorTextClass[meta.color], className)}>
        {meta.symbol}
      </span>
    );
  }

  const [first, second] = colorMeta[target.color].suits;
  return (
    <span aria-hidden="true" className={clsx('leading-none tracking-tighter', colorTextClass[target.color], className)}>
      {suitMeta[first].symbol}
      {suitMeta[second].symbol}
    </span>
  );
}
