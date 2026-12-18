import { Noto_Sans_Gurmukhi } from "next/font/google";
import { fontClasses } from "./fonts";

/* Punjabi (Gurmukhi) letters, as --font-script. Only the /pa layout imports this file. */
const gurmukhi = Noto_Sans_Gurmukhi({
  subsets: ["gurmukhi"],
  display: "swap",
  variable: "--font-script",
});

/** CSS variable classes for <html> on the Punjabi pages. */
export const fontClassesPa = `${fontClasses} ${gurmukhi.variable}`;
