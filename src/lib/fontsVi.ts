import { Barlow } from "next/font/google";
import { barlowClass } from "./fonts";

/*
 * Vietnamese needs letters Rubik does not have (ế, ộ, ữ and the rest), so the
 * Vietnamese pages use Barlow ExtraBold for headings. Their text uses the
 * site's own Barlow, whose font rules already carry the Vietnamese letters
 * (they load only when a page has some). Only the /vi layout imports this
 * file.
 *
 * Text used to have a second Barlow of its own here. Its rules, merged into
 * the stylesheet every page shares, overrode the preloaded text fonts, so
 * every English page downloaded them twice and showed them late (Dec 22,
 * 2026).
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

/** CSS variable classes for <html> on the Vietnamese pages. */
export const fontClassesVi = `${barlowHeadingVi.variable} ${barlowClass}`;
