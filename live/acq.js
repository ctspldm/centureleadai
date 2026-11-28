/**
 * Remember which advert or link brought this visitor, until they sign up.
 *
 * **Loaded by every public entry point** — the app, the pricing page and the product page —
 * which is the whole reason it is a separate file rather than a few lines inside one of them.
 * The capture first lived inside index.html, so somebody arriving from an advert onto
 * /pricing (the page an advert would actually point at) recorded nothing at all. The one case
 * this exists for was the one case it missed.
 *
 * sessionStorage, because signing up is rarely the first click: somebody lands from an advert,
 * reads the pricing, opens the product page, and only then creates an account — by which point
 * location.search is long gone. Reading the URL at signup time would attribute almost every
 * real signup to nothing.
 *
 * FIRST touch wins. If they arrive tagged and then navigate to an untagged page, the original
 * tags are what brought them and must not be overwritten by their own browsing.
 */
(function () {
  var KEY = 'cl.acq';
  try {
    if (sessionStorage.getItem(KEY)) return;              // already captured this session
    var q = new URLSearchParams(location.search);
    var acq = {};
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'ref', 'source'];
    for (var i = 0; i < keys.length; i++) {
      var v = q.get(keys[i]);
      if (v) acq[keys[i]] = v;
    }
    // A referring site is a real answer when no campaign tag came through. Our own pages are
    // excluded — arriving from our own pricing page says nothing about how they found us.
    if (document.referrer && document.referrer.indexOf(location.origin) !== 0) {
      acq.referrer = document.referrer;
    }
    if (Object.keys(acq).length) sessionStorage.setItem(KEY, JSON.stringify(acq));
  } catch (e) {
    // Private browsing blocks sessionStorage. Attribution is never worth breaking a page for.
  }
}());

/** What was captured, for the signup call to send. Always an object. */
function capturedAcquisition() {
  try { return JSON.parse(sessionStorage.getItem('cl.acq') || '{}'); }
  catch (e) { return {}; }
}
