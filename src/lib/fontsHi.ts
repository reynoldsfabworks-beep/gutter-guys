import { Noto_Sans_Devanagari } from "next/font/google";
import { fontClasses } from "./fonts";

/*
 * Hindi letters are in neither Rubik nor Barlow, so the Hindi pages add Noto
 * Sans Devanagari as --font-script, which the font stacks in globals.css try
 * after Rubik and Barlow. Only the /hi layout imports this file.
 */
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  display: "swap",
  variable: "--font-script",
});

/** CSS variable classes for <html> on the Hindi pages. */
export const fontClassesHi = `${fontClasses} ${devanagari.variable}`;
