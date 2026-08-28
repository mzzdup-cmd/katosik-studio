export type ClientAttribution = {
  pageUrl: string;
  referrer: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
};

/** Read UTM / referrer from the current browser page (client only). */
export function collectClientAttribution(): ClientAttribution {
  if (typeof window === "undefined") {
    return {
      pageUrl: "",
      referrer: null,
      utmSource: null,
      utmMedium: null,
      utmCampaign: null,
      utmContent: null,
      utmTerm: null,
    };
  }

  const params = new URLSearchParams(window.location.search);

  return {
    pageUrl: window.location.href,
    referrer: document.referrer?.trim() || null,
    utmSource: params.get("utm_source")?.trim() || null,
    utmMedium: params.get("utm_medium")?.trim() || null,
    utmCampaign: params.get("utm_campaign")?.trim() || null,
    utmContent: params.get("utm_content")?.trim() || null,
    utmTerm: params.get("utm_term")?.trim() || null,
  };
}
