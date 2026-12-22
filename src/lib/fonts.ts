import { Barlow, Rubik } from "next/font/google";

/**
 * The site's two fonts, shared by the English and translated layouts and the
 * 404 page. The fonts only some languages need live in their own files
 * (fontsVi.ts, fontsHi.ts and the rest): Next.js preloads every font made
 * in a file a layout imports, so keeping them here made every English page
 * download about 400 KB of Hindi, Punjabi, Arabic, Cyrillic and Vietnamese
 * fonts it never used, before its headline could show.
 */
const rubik = Rubik({
  weight: "800",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-rubik",
});

const barlow = Barlow({
  weight: ["400", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-barlow",
});

/** CSS variable classes for <html>. */
export const fontClasses = `${rubik.variable} ${barlow.variable}`;

/** Barlow's class alone, for pages with a heading font of their own (Vietnamese). */
export const barlowClass = barlow.variable;
