// Recent medical billing / RCM transactions shown on medical-billing.html.
// To update the feed, add an entry here. The six most recent by date are shown.
const MEDICAL_BILLING_DEALS = [
  {
    date: "2026-12-15",
    acquirer: "ECLAT Health Solutions",
    target: "Advantum Health",
    geography: "Louisville, KY",
    category: "Physician and specialty RCM",
    summary: "Adds end-to-end ambulatory and specialty revenue cycle services for physician groups.",
    source: "Business News This Week",
    url: "https://businessnewsthisweek.com/business/eclat-announces-advantum-health-acquisition/",
  },
  {
    date: "2026-08-27",
    acquirer: "Savista",
    target: "ABW Medical",
    geography: "Alpharetta, GA",
    category: "Ambulatory and FQHC RCM",
    summary: "Extends Savista into non-acute care, including FQHCs, medical groups and rural providers.",
    source: "Savista",
    url: "https://www.savistarcm.com/insights/savista-acquires-abw-medical",
  },
  {
    date: "2026-07-28",
    acquirer: "Sustainable Medical Billing",
    target: "RevCycle Partners",
    geography: "Glen Ellyn, IL",
    category: "Optometry billing",
    summary: "Adds billing and credentialing for more than 400 eyecare practices nationwide.",
    source: "RevCycle Partners",
    url: "https://revcycle-partners.com/sustainable-medical-billing-acquires-revcycle-partners-expanding-national-leadership-in-specialty-revenue-cycle-management/",
  },
  {
    date: "2026-06-09",
    acquirer: "Radiant Healthcare",
    target: "Pro Med Billing and Ebix Inc. of Wisconsin",
    geography: "Midland, MI · Greendale, WI",
    category: "Physician billing and RCM",
    summary: "Two privately held billing firms, founded in 1987 and 1977, join Radiant's coding and billing operation.",
    source: "Radiant Healthcare",
    url: "https://www.radiant.healthcare/press-media/radiant-healthcare-acquires-ebix-and-pro-med-billing",
  },
  {
    date: "2025-03-11",
    acquirer: "Knack RCM",
    target: "PPM Partners",
    geography: "Montgomery, AL",
    category: "Anesthesia billing",
    summary: "Adds a 1991-founded anesthesia billing and practice management firm to Knack's anesthesia division.",
    source: "Healthcare IT Today",
    url: "https://www.healthcareittoday.com/2025/04/08/knack-rcm-announces-acquisition-of-ppm-partners-expanding-expertise-in-anesthesia-revenue-cycle-management/",
  },
];

(() => {
  const list = document.querySelector("[data-medical-billing-deals]");
  if (!list) return;

  const formatDate = (iso) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  const deals = [...MEDICAL_BILLING_DEALS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  list.replaceChildren(...deals.map((deal) => {
    const item = el("li", "deal");
    const when = el("time", "deal-date", formatDate(deal.date));
    when.dateTime = deal.date;

    const parties = el("div", "deal-parties");
    parties.append(el("p", "deal-acquirer", deal.acquirer), el("p", "deal-target", `${deal.verb || "acquired"} ${deal.target}`));

    const meta = el("div", "deal-meta");
    meta.append(el("span", "deal-category", deal.category), el("span", "deal-geo", deal.geography));

    const body = el("div", "deal-body");
    const source = el("a", "deal-source", deal.source);
    source.href = deal.url;
    source.target = "_blank";
    source.rel = "noopener";
    body.append(el("p", "deal-summary", deal.summary), source);

    item.append(when, parties, meta, body);
    return item;
  }));
  list.hidden = false;
})();
