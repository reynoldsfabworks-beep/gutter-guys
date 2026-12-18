import { Barlow } from "next/font/google";

/*
 * Vietnamese needs letters Rubik does not have (ế, ộ, ữ and the rest), so the
 * Vietnamese pages use Barlow ExtraBold for headings and Barlow with its
 * Vietnamese letters for text. Only the /vi layout imports this file.
 *
 * preload: false because the build merges these font rules into the
 * stylesheet every page shares, and a preload would then make every English
 * page download them too. The /vi pages still get them, a moment after the
 * stylesheet loads.
 */
const barlowHeadingVi = Barlow({
  weight: "800",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  preload: false,
  variable: "--font-rubik",
});

const barlowVi = Barlow({
  weight: ["400", "600"],
  subsets: ["latin", "vietnamese"],
  display: "swap",
  preload: false,
  variable: "--font-barlow",
});

/** CSS variable classes for <html> on the Vietnamese pages. */
export const fontClassesVi = `${barlowHeadingVi.variable} ${barlowVi.variable}`;
