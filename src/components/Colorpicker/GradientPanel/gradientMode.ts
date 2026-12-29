export type GradientType = 'linear' | 'radial';

/** Remember the linear angle across linear ↔ radial toggles. */
export function rememberLinearAngle(
  type: GradientType,
  modifier: string | number,
  lastLinearAngle: number
): number {
  if (type === 'linear' && typeof modifier === 'number') {
    return modifier;
  }
  return lastLinearAngle;
}

/** Next type/modifier when the user toggles gradient mode. */
export function nextGradientMode(
  type: GradientType,
  modifier: string | number,
  lastLinearAngle: number,
  activeRadialCss: string
): { type: GradientType; modifier: string | number; lastLinearAngle: number } {
  if (type === 'linear') {
    const angle = rememberLinearAngle(type, modifier, lastLinearAngle);
    return {
      type: 'radial',
      modifier: activeRadialCss,
      lastLinearAngle: angle
    };
  }

  return {
    type: 'linear',
    modifier: lastLinearAngle,
    lastLinearAngle
  };
}
