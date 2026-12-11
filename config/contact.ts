/**
 * The business name, phone number and email. Edit them here: config/business.ts
 * reads them from this file.
 *
 * They live in their own small file because the call, text and quote buttons
 * run in the visitor's browser, and importing all of config/business.ts there
 * would send every setting to every visitor on every page.
 */
export const contact = {
  name: "Gutter Guys",

  /** `texts`: customers can also text this number. */
  phone: {
    display: "(510) 371-4872",
    e164: "+15103714872",
    texts: true,
  },

  // Jacob switched to this address on Dec 5, 2026 (was thegutterguys@gmail.com).
  email: "thegutterguys2026@gmail.com",
};
