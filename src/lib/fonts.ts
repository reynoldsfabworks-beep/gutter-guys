import { Barlow, Rubik } from "next/font/google";

/** The site's two fonts, shared by the English and Spanish layouts and the 404 page. */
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
