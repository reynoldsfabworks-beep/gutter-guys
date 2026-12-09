import {
  Barlow,
  Noto_Sans,
  Noto_Sans_Arabic,
  Noto_Sans_Devanagari,
  Noto_Sans_Gurmukhi,
  Rubik,
} from "next/font/google";

/** The site's two fonts, shared by the English and translated layouts and the 404 page. */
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

/*
 * Vietnamese needs letters Rubik does not have (ế, ộ, ữ and the rest), so the
 * Vietnamese pages use Barlow ExtraBold for headings and Barlow with its
 * Vietnamese letters for text. Only the /vi layout loads these.
 */
const barlowHeadingVi = Barlow({
  weight: "800",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-rubik",
});

const barlowVi = Barlow({
  weight: ["400", "600"],
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-barlow",
});

/** CSS variable classes for <html> on the Vietnamese pages. */
export const fontClassesVi = `${barlowHeadingVi.variable} ${barlowVi.variable}`;

/*
 * Hindi, Punjabi and Arabic letters are in none of the fonts above, so their
 * pages add a Noto Sans font for that script as --font-script, which the
 * font stacks in globals.css try after Rubik and Barlow. English words,
 * numbers and prices on those pages stay in Rubik and Barlow. Only the font
 * for the page's own script loads.
 */
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  display: "swap",
  variable: "--font-script",
});

const gurmukhi = Noto_Sans_Gurmukhi({
  subsets: ["gurmukhi"],
  display: "swap",
  variable: "--font-script",
});

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  display: "swap",
  variable: "--font-script",
});

/** CSS variable classes for <html> on the Hindi pages. */
export const fontClassesHi = `${fontClasses} ${devanagari.variable}`;
/** CSS variable classes for <html> on the Punjabi pages. */
export const fontClassesPa = `${fontClasses} ${gurmukhi.variable}`;
/** CSS variable classes for <html> on the Arabic pages. */
export const fontClassesAr = `${fontClasses} ${arabic.variable}`;

/*
 * Russian and Ukrainian: Rubik has Cyrillic letters for headings, but Barlow
 * does not, so text falls through to Noto Sans Cyrillic as --font-script,
 * the same way as Hindi, Punjabi and Arabic. Korean, like Chinese, uses the
 * phone's or computer's own font.
 */
const cyrillic = Noto_Sans({
  subsets: ["cyrillic"],
  display: "swap",
  variable: "--font-script",
});

/** CSS variable classes for <html> on the Russian and Ukrainian pages. */
export const fontClassesCyrillic = `${fontClasses} ${cyrillic.variable}`;
