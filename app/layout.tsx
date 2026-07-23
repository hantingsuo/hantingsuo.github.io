import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hantingsuo.github.io"),
  title: {
    default: "Hanting Suo · Robotics & EEG Research",
    template: "%s · Hanting Suo",
  },
  description:
    "Academic portfolio of Hanting Suo, an undergraduate researcher working on quadruped robotics, reliable autonomous systems, and EEG generalization.",
  authors: [{ name: "Hanting Suo" }],
  openGraph: {
    title: "Hanting Suo · Robotics & EEG Research",
    description:
      "Quadruped robotics, reliable autonomous systems, and rigorous EEG machine learning.",
    type: "website",
    locale: "en_US",
    images: ["/og-card.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
