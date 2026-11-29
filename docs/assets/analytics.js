(() => {
  const measurementId = "G-SY5YCTVBY0";
  const serviceUrls = new Set([
    "https://prodclub.ai/r/NJJU47?src=gptsub",
    "https://prodclub.vip/",
  ]);
  const path = window.location.pathname;
  const filename = path.split("/").pop() || "index.html";
  const pageId = filename === "index.html"
    ? "home"
    : filename.replace(/\.html$/, "").replace(/-/g, "_");

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());

  let referrer = "";
  if (document.referrer) {
    try {
      const source = new URL(document.referrer);
      referrer = source.origin + source.pathname;
    } catch (_) {
      // Ignore an invalid referrer; never forward its raw value.
    }
  }

  window.gtag("config", measurementId, {
    page_location: window.location.origin + path,
    page_referrer: referrer,
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-service-placement]");
    if (!link || !serviceUrls.has(link.href)) return;
    window.gtag("event", "service_click", {
      page_id: pageId,
      placement: link.dataset.servicePlacement,
      transport_type: "beacon",
    });
  });
})();
