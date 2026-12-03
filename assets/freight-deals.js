// Recent freight brokerage transactions shown on freight-brokers.html.
// To update the feed, add an entry here. The six most recent by date are shown.
const FREIGHT_DEALS = [
  {
    date: "2026-10-07",
    acquirer: "Radiant Logistics",
    target: "Whitacre Logistics Services' Dallas operation",
    geography: "Dallas, TX",
    category: "Intermodal and over-the-road brokerage",
    summary: "Adds a Dallas brokerage serving building materials, manufacturing and packaging shippers to Radiant's Road & Rail platform.",
    source: "FreightWaves",
    url: "https://www.freightwaves.com/news/radiant-logistics-latest-deal-expands-its-bi-modal-broker-platform",
  },
  {
    date: "2026-10-05",
    acquirer: "C.H. Robinson",
    target: "RXO",
    verb: "agreed to acquire",
    geography: "United States",
    category: "Truckload, expedited and last mile",
    summary: "A $5.8 billion cash-and-stock deal between two of the largest U.S. 3PLs, expected to close in the first half of 2027.",
    source: "Modern Distribution Management",
    url: "https://www.mdm.com/news/mergers-acquisitions/c-h-robinson-to-acquire-rxo-in-5-8b-logistics-deal/",
  },
  {
    date: "2026-09-10",
    acquirer: "Centre Partners and Altivare Capital",
    target: "Navajo Expedited",
    geography: "Lakeland, FL",
    category: "Dry van and temperature-controlled truckload",
    summary: "Private equity backing for an eight-year-old truckload broker, with plans to expand its technology and pursue complementary acquisitions.",
    source: "FreightWaves",
    url: "https://www.freightwaves.com/news/pe-firms-buy-3pl-navajo-expedited-target-other-acquisitions",
  },
  {
    date: "2026-09-02",
    acquirer: "FitzMark",
    target: "United Transportation Services",
    geography: "Aurora, CO",
    category: "Trade show and retail logistics",
    summary: "FitzMark's 11th acquisition since 2006 adds trade show logistics, warehousing and white-glove delivery to its 3PL offering.",
    source: "FreightWaves",
    url: "https://www.freightwaves.com/news/fitzmarks-latest-broker-acquisition-adds-trade-show-logistics-capabilities",
  },
  {
    date: "2026-03-25",
    acquirer: "Echo Global Logistics",
    target: "ITS Logistics",
    verb: "completed its acquisition of",
    geography: "Reno, NV",
    category: "Drayage, intermodal and truckload",
    summary: "Combines two large brokerage platforms into a 3PL with more than $5 billion in annual revenue.",
    source: "FreightWaves",
    url: "https://www.freightwaves.com/news/echo-global-logistics-expands-platform-with-its-acquisition",
  },
  {
    date: "2026-03-10",
    acquirer: "Fura",
    target: "Barton Logistics",
    geography: "Bandera, TX",
    category: "Truckload, LTL and expedited",
    summary: "Fura's fifth acquisition brings a founder-led Texas broker and its long-standing shipper partnerships onto its AI-powered platform.",
    source: "FreightWaves",
    url: "https://www.freightwaves.com/news/freight-broker-fura-announces-5th-acquisition",
  },
];

(() => {
  const list = document.querySelector("[data-freight-deals]");
  if (!list) return;

  const formatDate = (iso) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  const deals = [...FREIGHT_DEALS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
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
