import { Barlow, Rubik } from "next/font/google";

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
