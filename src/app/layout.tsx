import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/data/content";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IntroOverlay } from "@/components/IntroOverlay";
import { MagneticCursor } from "@/components/ui/magnetic-cursor";
import ParticleDrift from "@/components/ui/particle-drift";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${siteContent.profile.name} — ${siteContent.profile.headline}`,
  description: siteContent.profile.intro,
};

const initScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('intro-skip');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body
        className={`${barlowCondensed.variable} ${dmSans.variable} ${geistMono.variable} relative flex min-h-screen flex-col bg-background text-foreground antialiased`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <ParticleDrift mode="auto" density={1} opacity={0.95} />
        </div>
        <MagneticCursor
          magneticFactor={0.16}
          blendMode="normal"
          cursorSize={12}
          hoverPadding={4}
        >
          <IntroOverlay />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
        </MagneticCursor>
      </body>
    </html>
  );
}
