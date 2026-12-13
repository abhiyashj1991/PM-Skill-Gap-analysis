import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PM skill gap analysis",
  description:
    "A free instruction file that turns any LLM into a skill gap coach for Product Managers: scores you on 18 skills against your target role and builds a 90-day plan tied to outcomes.",
  other: {
    "claude:search":
      "Landing page for a free PM skill gap analysis instruction file. Visitors copy or download instructions that make any LLM assess a Product Manager's CV and work against a target role level and build an outcome-based learning plan. Stone background, black type, brick-red accents, a sample gap report and a ruled career ladder table.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700;800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
