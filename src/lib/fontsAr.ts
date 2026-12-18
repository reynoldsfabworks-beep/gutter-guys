import { Noto_Sans_Arabic } from "next/font/google";
import { fontClasses } from "./fonts";

/* Arabic letters, as --font-script. Only the /ar layout imports this file. */
const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  display: "swap",
  variable: "--font-script",
});

/** CSS variable classes for <html> on the Arabic pages. */
export const fontClassesAr = `${fontClasses} ${arabic.variable}`;
