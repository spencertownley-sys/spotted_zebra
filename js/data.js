/*
 * ─── EDIT ME ───────────────────────────────────────────────────────────
 * Email, form and social links live here. No build step needed.
 * Shows are in _data/shows.yml.
 * ───────────────────────────────────────────────────────────────────────
 */
window.SZ = {
  email: "contact@spottedzebra.party",

  /*
   * Where the booking form (and mailing list signup) sends. FormSubmit (free,
   * no account) emails each one to the address at the end. It stays on
   * booking@ because that address is already activated with FormSubmit;
   * visitors never see it. Both booking@ and contact@ forward to the band's
   * Gmail through Cloudflare Email Routing. The very first booking sends an
   * "Activate form" email there instead; click it once and you're set.
   * Leave it as "" to fall back to opening the visitor's email app.
   */
  formEndpoint: "https://formsubmit.co/ajax/booking@spottedzebra.party",

  socials: {
    instagram: "https://www.instagram.com/spottedzebramusic",
    facebook: "https://www.facebook.com/spottedzebramusic/",
    youtube: "https://www.youtube.com/@SpottedZebraMusic",
  },

  /*
   * Shows now live in _data/shows.yml (one list, used for the show list, the
   * pop-up and Google's event data). The homepage passes them in as SZ.shows.
   *
   * Pop-up: the next show that has both a flyer and a ticket link pops up
   * on the homepage (once per visit) with a "Buy tickets" button.
   * Add popup: false to a show to skip it, or set popup: false below to
   * turn the pop-up off entirely.
   */
  popup: true,
};
