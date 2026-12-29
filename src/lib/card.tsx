import type { CSSProperties, ReactNode } from "react";
import type { CardParams } from "./params";
import { softBlob, themes, rgba, type Theme } from "./theme";
import { LOGO_PATHS, LOGO_VIEWBOX, SIGNATURE_PATHS } from "./marks";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
export const FONT_FAMILY = "Inter";
export const MONO_FAMILY = "JetBrains Mono";

const PAD_X = 72;
const PAD_Y = 60;

export interface CardAssets {
  /** Data URL of the cover image, already fetched and validated. */
  imageSrc?: string;
}

export type CardProps = CardParams & CardAssets;

/* ─── Type scale ───────────────────────────────────────────────────────── */

function titleSize(length: number, narrow: boolean) {
  const steps = narrow
    ? [
        [16, 80],
        [28, 70],
        [44, 60],
        [64, 52],
        [86, 46],
        [Infinity, 42],
      ]
    : [
        [16, 112],
        [28, 96],
        [44, 82],
        [64, 70],
        [86, 62],
        [Infinity, 56],
      ];
  return steps.find(([max]) => length <= max)![1];
}

const tight = (size: number, em = -0.035) => Math.round(size * em * 100) / 100;

/* ─── Pieces ───────────────────────────────────────────────────────────── */

/** The site's background, still: a soft lift with an ember glow and a teal glow, fading into the page. */
function Glow({ t }: { t: Theme }) {
  const blobs = [
    softBlob(t.warm, "48% 74%", "16% 8%", t.warmAmt),
    softBlob(t.cool, "40% 64%", "88% 26%", t.coolAmt),
    softBlob(t.warm, "30% 46%", "64% 0%", t.warmAmt * 0.45),
    softBlob(t.lift, "80% 90%", "50% 18%", t.liftAmt),
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: OG_WIDTH,
        height: OG_HEIGHT,
        display: "flex",
        backgroundImage: [
          // Fade the light into the page towards the bottom, like the site's vignette.
          `linear-gradient(to bottom, ${rgba(t.bgRgb, 0)} 0%, ${rgba(t.bgRgb, 0)} 34%, ${rgba(t.bgRgb, 0.65)} 66%, ${rgba(t.bgRgb, 1)} 92%)`,
          ...blobs,
        ].join(", "),
      }}
    />
  );
}

function Logo({ color, height }: { color: string; height: number }) {
  return (
    <svg
      width={(height * 46) / 32}
      height={height}
      viewBox={LOGO_VIEWBOX}
      xmlns="http://www.w3.org/2000/svg"
    >
      {LOGO_PATHS.map((d) => (
        <path key={d} d={d} fill={color} />
      ))}
    </svg>
  );
}

function Signature({ color, height }: { color: string; height: number }) {
  // Crop to the handwritten part (skip the small monogram above it).
  return (
    <svg
      width={(height * 45) / 17}
      height={height}
      viewBox="0 14 45 17"
      xmlns="http://www.w3.org/2000/svg"
    >
      {SIGNATURE_PATHS.slice(0, 2).map((d) => (
        <path key={d} d={d} fill={color} />
      ))}
    </svg>
  );
}

/** The site's status line: an ember dot and a mono label, in a quiet raised pill. */
function Pill({ t, children }: { t: Theme; children: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        height: 44,
        padding: "0 20px 0 17px",
        borderRadius: 999,
        backgroundColor: t.dark ? "rgba(18, 18, 17, 0.6)" : "rgba(255, 253, 249, 0.7)",
        boxShadow: `inset 0 0 0 1.5px ${t.lineStrong}`,
        color: t.ink2,
        fontFamily: MONO_FAMILY,
        fontSize: 20,
        fontWeight: 500,
      }}
    >
      <div
        style={{
          width: 9,
          height: 9,
          borderRadius: 999,
          backgroundColor: t.accent,
          marginRight: 12,
          boxShadow: `0 0 0 4px ${t.accentSoft}`,
        }}
      />
      {children}
    </div>
  );
}

function TopRow({ t, type }: { t: Theme; type?: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 44,
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <Logo color={t.ink} height={30} />
        <div
          style={{
            marginLeft: 16,
            fontSize: 26,
            fontWeight: 600,
            color: t.ink,
            letterSpacing: tight(26, -0.02),
          }}
        >
          anit.dev
        </div>
      </div>
      {type ? <Pill t={t}>{type}</Pill> : null}
    </div>
  );
}

function Footer({
  t,
  meta,
  name = true,
  signature = true,
}: {
  t: Theme;
  meta?: string;
  name?: boolean;
  signature?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderTop: `1.5px solid ${t.line}`,
        paddingTop: 26,
        height: 78,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 24, flex: 1, minWidth: 0 }}>
        {name ? (
          <div style={{ color: t.ink, fontWeight: 600, letterSpacing: tight(24, -0.015), flexShrink: 0 }}>
            Anit Jha
          </div>
        ) : null}
        {name && meta ? (
          <div
            style={{
              width: 5,
              height: 5,
              flexShrink: 0,
              borderRadius: 999,
              backgroundColor: t.ink3,
              margin: "0 16px",
              opacity: 0.8,
            }}
          />
        ) : null}
        {meta ? (
          <div
            style={{
              display: "block",
              color: t.ink3,
              fontFamily: MONO_FAMILY,
              fontSize: 20,
              fontWeight: 400,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              flex: 1,
              minWidth: 0,
            }}
          >
            {meta}
          </div>
        ) : null}
      </div>
      {signature ? (
        <div style={{ display: "flex", marginLeft: 32, flexShrink: 0 }}>
          <Signature color={t.ink3} height={34} />
        </div>
      ) : null}
    </div>
  );
}

function Frame({
  t,
  src,
  width,
  height,
  radius,
}: {
  t: Theme;
  src: string;
  width: number;
  height: number;
  radius: number;
}) {
  // Like a project card on the site: a raised surface with one even inset around the image.
  const inset = 12;
  return (
    <div
      style={{
        display: "flex",
        padding: inset,
        borderRadius: radius + inset,
        backgroundColor: t.raise,
        boxShadow: `inset 0 0 0 1.5px ${t.line}, ${t.shadow}`,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        width={width}
        height={height}
        alt=""
        style={{
          width,
          height,
          objectFit: "cover",
          borderRadius: radius,
        }}
      />
    </div>
  );
}

/* ─── Layouts ──────────────────────────────────────────────────────────── */

function Shell({ t, children }: { t: Theme; children: ReactNode }) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: OG_WIDTH,
        height: OG_HEIGHT,
        backgroundColor: t.bg,
        fontFamily: FONT_FAMILY,
        color: t.ink2,
      }}
    >
      <Glow t={t} />
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          padding: `${PAD_Y}px ${PAD_X}px`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

const blockText = (style: CSSProperties): CSSProperties => ({
  display: "block",
  ...style,
});

/** Keep the last two words together so a line never ends with a lone word. */
const noOrphan = (text: string) => text.replace(/ (\S{1,12})$/, "\u00a0$1");

const same = (a?: string, b?: string) =>
  Boolean(a && b && a.trim().toLowerCase() === b.trim().toLowerCase());

function DefaultCard(p: CardProps) {
  const t = themes[p.theme];
  // Avoid saying the same thing twice, e.g. the legacy `?title=Blog&type=blogs`.
  const type = same(p.type, p.title) ? undefined : p.type;
  const showName = !same(p.title, "Anit Jha");
  const withImage = Boolean(p.imageSrc);
  const size = titleSize(p.title.length, withImage);
  const textWidth = withImage ? 520 : OG_WIDTH - PAD_X * 2;
  const descSize = withImage ? 26 : 29;

  return (
    <Shell t={t}>
      <TopRow t={t} type={type} />
      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: textWidth,
            paddingBottom: 8,
          }}
        >
          <div
            style={blockText({
              fontSize: size,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: tight(size, -0.032),
              color: t.ink,
              lineClamp: 4,
              // Satori's balancing is only reliable for short titles.
              ...(p.title.length <= 48 ? { textWrap: "balance" as const } : {}),
            })}
          >
            {p.title}
          </div>
          {p.description ? (
            <div
              style={blockText({
                marginTop: size > 70 ? 26 : 22,
                fontSize: descSize,
                fontWeight: 400,
                lineHeight: 1.42,
                letterSpacing: tight(descSize, -0.01),
                color: t.ink2,
                lineClamp: withImage ? 3 : 2,
                maxWidth: withImage ? textWidth : 940,
              })}
            >
              {noOrphan(p.description)}
            </div>
          ) : null}
        </div>
        {withImage ? (
          <Frame t={t} src={p.imageSrc!} width={452} height={260} radius={8} />
        ) : null}
      </div>
      <Footer t={t} meta={p.meta} name={showName} />
    </Shell>
  );
}

export function Card(props: CardProps) {
  return <DefaultCard {...props} />;
}

/* ─── Fonts ────────────────────────────────────────────────────────────── */

type Weight = 400 | 500 | 600 | 700;

/** Inter for text (the closest open match to the site's system type), JetBrains Mono for labels and meta. */
export const FONT_FILES: Array<{ name: string; weight: Weight; file: string }> = [
  ...([400, 500, 600, 700] as const).flatMap((weight) => [
    { name: FONT_FAMILY, weight, file: `inter-latin-${weight}-normal.woff` },
    { name: FONT_FAMILY, weight, file: `inter-latin-ext-${weight}-normal.woff` },
  ]),
  { name: MONO_FAMILY, weight: 400, file: "jetbrains-mono-latin-400-normal.woff" },
  { name: MONO_FAMILY, weight: 500, file: "jetbrains-mono-latin-500-normal.woff" },
];

export type FontData = Array<{ name: string; weight: Weight; data: ArrayBuffer }>;

export function ogFonts(data: FontData) {
  return data.map(({ name, weight, data: buf }) => ({ name, data: buf, weight, style: "normal" as const }));
}
