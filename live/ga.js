/*
 * GOOGLE ANALYTICS FOR THE PUBLIC PAGES.
 *
 * /pricing, /product.html and /start had the attribution capture but no analytics at all, so
 * Google never saw the page an advert lands on. A visitor arriving from an ad and signing up
 * minutes later was recorded as two unrelated people, and the signup as coming from nowhere -
 * which makes every campaign unmeasurable however carefully the signup event is fired.
 *
 * A SHARED FILE, not three copies. The gate below is the only thing standing between a
 * white-labelled customer and the supplier's measurement id, and a rule that has to be
 * repeated in three places is a rule that will be right in two of them.
 *
 * The measurement id is NOT written here. index.html learned this the same way: the file is
 * served to every hostname this process answers on, so an id in the source sits in View Source
 * on a customer's own domain, where one search leads back to the supplier. It is asked for,
 * and only our own hosts are told it.
 */
(function () {
  'use strict';

  fetch('/api/brand', { credentials: 'same-origin' })
    .then(function (response) { return response.json(); })
    .then(function (brand) {
      /*
       * Three conditions, and all three must hold:
       *   brand.custom      false - this is not a white-labelled customer's domain
       *   brand.analyticsId present - the server was given an id to hand out
       *
       * The server only includes analyticsId on the non-custom answer, so the second check is
       * belt and braces. Failing closed is the point: if this call errors, times out, or comes
       * back in a shape we did not expect, nothing loads. A missing page view costs a number
       * on a chart; a tag loading on the wrong domain costs a customer relationship.
       */
      if (!brand || brand.custom || !brand.analyticsId) return;

      var tag = document.createElement('script');
      tag.async = true;
      tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(brand.analyticsId);
      document.head.appendChild(tag);

      window.dataLayer = window.dataLayer || [];
      function gtag() { window.dataLayer.push(arguments); }
      window.gtag = gtag;
      gtag('js', new Date());

      /*
       * Nothing identifying anybody is sent. These pages are public and nobody is signed in,
       * so there is no name, no email and no workspace to leak even by accident - but
       * anonymize_ip is set anyway, to match the app and because the setting is free.
       */
      gtag('config', brand.analyticsId, { anonymize_ip: true });
    })
    .catch(function () {
      /* Silent. A visitor reading the pricing page must never see a console error, and a
         failure here has no consequence beyond one uncounted visit. */
    });
})();
