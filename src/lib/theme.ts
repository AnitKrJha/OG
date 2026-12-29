/**
 * anit.dev "Ember" tokens (the site's src/styles/global.css), in sRGB for satori.
 * Near-black or warm paper, with ember and teal light, like the site's background shader.
 */

export type ThemeName = "dark" | "light";

type Rgb = readonly [number, number, number];

export interface Theme {
  dark: boolean;
  bg: string;
  /** Raised surfaces: the image frame and the pill. */
  raise: string;
  ink: string;
  ink2: string;
  ink3: string;
  line: string;
  lineStrong: string;
  accent: string;
  accentSoft: string;
  /** Background light: an ember glow, a teal glow and a soft lift, as RGB so we can ramp alpha. */
  warm: Rgb;
  cool: Rgb;
  lift: Rgb;
  warmAmt: number;
  coolAmt: number;
  liftAmt: number;
  bgRgb: Rgb;
  shadow: string;
}

export const themes: Record<ThemeName, Theme> = {
  dark: {
    dark: true,
    bg: "#0c0c0b",
    raise: "#121211",
    ink: "#ecebe6",
    ink2: "#b4b3ad",
    ink3: "#8f8e88",
    line: "rgba(236, 235, 230, 0.1)",
    lineStrong: "rgba(236, 235, 230, 0.16)",
    accent: "#ff7a3d",
    accentSoft: "rgba(255, 122, 61, 0.16)",
    // Kept concentrated: thin wide glows on near-black read as brown.
    warm: [255, 92, 36],
    cool: [51, 194, 209],
    lift: [64, 62, 58],
    warmAmt: 0.34,
    coolAmt: 0.2,
    liftAmt: 0.5,
    bgRgb: [12, 12, 11],
    shadow: "0 24px 60px rgba(0, 0, 0, 0.5)",
  },
  light: {
    dark: false,
    bg: "#f3f0e9",
    raise: "#fffdf9",
    ink: "#1b1a18",
    ink2: "#4a4844",
    ink3: "#6b6964",
    line: "rgba(27, 26, 24, 0.1)",
    lineStrong: "rgba(27, 26, 24, 0.16)",
    accent: "#b64317",
    accentSoft: "rgba(182, 67, 23, 0.12)",
    warm: [255, 148, 82],
    cool: [102, 204, 194],
    lift: [255, 254, 251],
    warmAmt: 0.5,
    coolAmt: 0.34,
    liftAmt: 0.7,
    bgRgb: [243, 240, 233],
    shadow: "0 24px 60px rgba(120, 70, 30, 0.16)",
  },
};

export function rgba([r, g, b]: Rgb, a: number): string {
  return `rgba(${r}, ${g}, ${b}, ${Math.round(a * 1000) / 1000})`;
}

/**
 * A radial gradient whose alpha follows a smooth, roughly gaussian falloff.
 * Satori has no blur filter, so this ramp is what makes the glows feel soft.
 */
export function softBlob(
  color: Rgb,
  size: string,
  at: string,
  strength: number,
): string {
  const stops: Array<[number, number]> = [
    [1, 0],
    [0.9, 16],
    [0.68, 34],
    [0.42, 52],
    [0.2, 70],
    [0.07, 86],
    [0, 100],
  ];
  const ramp = stops
    .map(([a, p]) => `${rgba(color, a * strength)} ${p}%`)
    .join(", ");
  return `radial-gradient(${size} at ${at}, ${ramp})`;
}
