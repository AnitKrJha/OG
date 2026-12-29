import "./globals.css";
import type { Metadata, Viewport } from "next";
const title = "OG image generator for anit.dev";
const description =
  "Open Graph cards for anit.dev, rendered on the fly from a URL. Pick a title, a label and an optional cover, then copy the link.";
const ogImage =
  "/og?title=Open%20Graph%20images%2C%20rendered%20from%20a%20URL&type=Tool&description=Blog%20posts%2C%20projects%20and%20the%20home%20page%20all%20share%20one%20calm%2C%20on%20brand%20card.&meta=og.anit.dev";

export const metadata: Metadata = {
  metadataBase: new URL("https://og.anit.dev"),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "anit.dev",
    title,
    description,
    images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f0e9" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0b" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
