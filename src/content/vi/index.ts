import type { Translation } from "@/content/i18n";
import { bookingForm, bookPage } from "./bookingForm";
import { bookingOffers } from "./bookingOffers";
import { about, areas, discount, faq } from "./infoPages";
import { offers } from "./offers";
import {
  contact,
  county,
  eyebrow,
  home,
  pages,
  pricing,
  quotePage,
  quoteSent,
  servicesPage,
} from "./pages";
import { quoteForm } from "./quoteForm";
import { serviceDetail, serviceDetails } from "./serviceDetails";
import { groups, services } from "./services";
import { consent, footer, server, ui } from "./ui";

/** Everything the Vietnamese pages say. Draft, Dec 8, 2026; see docs/TRANSLATIONS.md. */
export const vi: Translation = {
  lang: "vi",
  pages,
  eyebrow,
  county,
  ui,
  footer,
  consent,
  server,
  services,
  serviceDetails,
  serviceDetail,
  groups,
  offers,
  quoteForm,
  bookingForm,
  bookingOffers,
  bookPage,
  home,
  servicesPage,
  pricing,
  contact,
  quotePage,
  quoteSent,
  about,
  faq,
  areas,
  discount,
};
