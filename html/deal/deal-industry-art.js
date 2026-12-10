/* VlinkPay Deal Site artwork from vlink-nexora-fe commit 3fdb84e837. */
(() => {
  const base = new URL('assets/industry-3d/', document.currentScript.src);
  const available = new Set([
    "acupuncture", "arts", "association", "auto_other", "bakery", "banquet", "bar", "barber",
    "beauty_other", "beautyschool", "bodyshop", "bridal", "bus", "cargo", "carrental", "carwash",
    "catering", "charity", "chiro", "clean", "clinic", "commercialclean", "community_other", "convenience",
    "cosmetic", "daycare", "dealer", "dental", "diet", "drink", "driving", "electronics",
    "entertain", "equipment", "esl", "eye", "eyewear", "fashion", "fastfood", "fitness",
    "flight", "floor", "flower", "food", "foodtruck", "furniture", "garage", "hair",
    "homefood", "homehealth", "hotel", "hotpot", "hvac", "immigration", "import", "injury",
    "inspection", "insurance", "invest", "jewelry", "kids", "lab", "landscape", "lash",
    "laundry", "lawyer", "lease", "loan", "locksmith", "market", "marketing", "mechanic",
    "media", "medspa", "mental", "moving", "music", "nail", "notary", "paint",
    "pedi", "pest", "pet", "pharm", "photo", "planner", "plumbing", "pmu",
    "pool", "print", "realtor", "remit", "remodel", "rental", "rentalevent", "ride",
    "roof", "seafood", "section-auto", "section-beauty", "section-biz", "section-community", "section-edu", "section-event",
    "section-family", "section-finance", "section-food", "section-health", "section-home", "section-pinned", "section-shop", "section-shops",
    "section-travel", "security", "senior", "shoes", "skin", "software", "spa", "specialist",
    "staffing", "supply", "tax", "techrepair", "telecom", "temple", "tint", "tire",
    "tour", "tutor", "vegan", "vet", "vietschool", "visa", "vocational", "wax",
    "yoga",
  ]);
  const aliases = { cosmetics: 'cosmetic', boba: 'drink', education: 'edu', events: 'event', business: 'biz' };
  // Prototype industries without a dedicated icon in this VlinkPay pack.
  const groupFallbacks = {
    wellness: 'health', meditation: 'health', sauna: 'health',
    homestay: 'travel', resort: 'travel', vacationrental: 'travel', camping: 'travel',
    farmersmarket: 'shop', nightmarket: 'shop', wholesale: 'shop', headspa: 'beauty',
  };
  window.NEXORA_DEAL_INDUSTRY_ART = (key, fallback) => {
    const group = key.startsWith('group:') ? key.slice(6) : key.endsWith('_other') ? key.slice(0, -6) : '';
    const names = group ? ['section-' + (aliases[group] || group)] : [key, aliases[key], fallback, 'section-' + groupFallbacks[key]];
    const name = names.find(item => available.has(item));
    return name ? new URL(name + '.webp', base).href : null;
  };
})();
