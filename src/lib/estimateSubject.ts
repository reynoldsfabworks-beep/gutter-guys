/**
 * Every estimate request's email subject starts with this, so one Gmail
 * filter (Subject: "Form submission from estimate form") catches them all:
 * the form's own emails and the ones visitors send from their email app.
 */
export const ESTIMATE_SUBJECT = "Form submission from estimate form";
