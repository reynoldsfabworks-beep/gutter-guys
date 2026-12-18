import { Noto_Sans } from "next/font/google";
import { fontClasses } from "./fonts";

/*
 * Russian and Ukrainian: Rubik has Cyrillic letters for headings, but Barlow
 * does not, so text falls through to Noto Sans Cyrillic as --font-script,
 * the same way as Hindi, Punjabi and Arabic. Korean, like Chinese, uses the
 * phone's or computer's own font. Only the /ru and /uk layouts import this
 * file.
 *
 * preload: false because the build merges this font's rules into a
 * stylesheet English pages load too, and a preload would then make every
 * English page download it. The Russian and Ukrainian pages still get it, a
 * moment after the stylesheet loads.
 */
const cyrillic = Noto_Sans({
  subsets: ["cyrillic"],
  display: "swap",
  preload: false,
  variable: "--font-script",
});

/** CSS variable classes for <html> on the Russian and Ukrainian pages. */
export const fontClassesCyrillic = `${fontClasses} ${cyrillic.variable}`;
