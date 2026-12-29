import { nextGradientMode, rememberLinearAngle } from './gradientMode';

describe('gradientMode (#29)', () => {
  it('remembers a numeric linear angle', () => {
    expect(rememberLinearAngle('linear', 45, 180)).toBe(45);
    expect(rememberLinearAngle('radial', 'circle at center', 45)).toBe(45);
  });

  it('keeps the previous linear angle when switching radial → linear', () => {
    const toRadial = nextGradientMode(
      'linear',
      45,
      180,
      'circle at center'
    );
    expect(toRadial).toEqual({
      type: 'radial',
      modifier: 'circle at center',
      lastLinearAngle: 45
    });

    const back = nextGradientMode(
      toRadial.type,
      toRadial.modifier,
      toRadial.lastLinearAngle,
      'circle at center'
    );
    expect(back).toEqual({
      type: 'linear',
      modifier: 45,
      lastLinearAngle: 45
    });
  });

  it('does not fall back to 180 after an angle was set', () => {
    const afterToggle = nextGradientMode(
      'radial',
      'circle at left top',
      270,
      'circle at left top'
    );
    expect(afterToggle.modifier).toBe(270);
    expect(afterToggle.modifier).not.toBe(180);
  });
});
