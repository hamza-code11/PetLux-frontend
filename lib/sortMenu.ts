// Yahan order set karo. Ye order har pet type ke menu me same rahega.
const CATEGORY_ORDER = [
  "accessories",
  "food",
  "toys-clothes",
  "treats",
  "treats-supplements",
  "health-supplies",
  "litter-housebreaking",
];

// Sub-categories ka order (optional, chahiye to edit karo)
const SUBCATEGORY_ORDER = [
  "dry",
  "wet",
  "frozen",
  "cookies-biscuits-snacks",
  "treats",
  "toys",
  "clothing",
  "beds",
  "clean-up",
  "pooper-scoopers-bags",
  "supplements-vitamins",
  "dental-care",
];

// "Treats & Supplements" -> "treats-supplements"
const normalize = (s: string = "") =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function makeSorter(order: string[]) {
  return (a: any, b: any) => {
    const ia = order.indexOf(normalize(a.name));
    const ib = order.indexOf(normalize(b.name));

    // Jo list me nahi hain wo end me jayengi (alphabetical)
    const ra = ia === -1 ? Number.MAX_SAFE_INTEGER : ia;
    const rb = ib === -1 ? Number.MAX_SAFE_INTEGER : ib;

    if (ra !== rb) return ra - rb;
    return (a.name || "").localeCompare(b.name || "");
  };
}

const sortCategories = makeSorter(CATEGORY_ORDER);
const sortSubcategories = makeSorter(SUBCATEGORY_ORDER);

export function sortMenu(menu: any[]): any[] {
  return menu.map((pet) => ({
    ...pet,
    categories: [...(pet.categories || [])]
      .sort(sortCategories)
      .map((cat: any) => ({
        ...cat,
        children: [...(cat.children || [])].sort(sortSubcategories),
      })),
  }));
}
