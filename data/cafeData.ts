export type MenuCategory =
  | "All"
  | "Momos"
  | "Noodles & Thukpa"
  | "Tea & Coffee"
  | "Himalayan Specials"
  | "Bakery";

export interface MenuItem {
  id: string;
  name: string;
  nepaliName?: string;
  category: Exclude<MenuCategory, "All">;
  price: number;
  description: string;
  image: string;
  dietary: "Veg" | "Veg / Chicken" | "Vegan" | "Contains Dairy";
  featured?: boolean;
  note?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  aspect: "portrait" | "landscape" | "square";
}

export const BRAND_INFO = {
  name: "PAHADI ADDA",
  secondary: "KOLKATA",
  tagline: "A little closer to the hills.",
  greeting: "नमस्ते",
  demoDisclaimer:
    "Portfolio Concept Demo — Sample menu prices, hours, and Kolkata address are illustrative placeholders for this fictional café showcase.",
  placeholderLocation: {
    neighbourhood: "Southern Avenue / Hindustan Park (Sample Concept Location)",
    city: "Kolkata, West Bengal",
    hours: "Tue – Sun · 9:00 AM – 10:30 PM (Sample Hours)",
    email: "hello@pahadiadda-demo.example",
    phone: "+91 00000 00000 (Demo Placeholder)",
  },
};

export const MENU_CATEGORIES: MenuCategory[] = [
  "All",
  "Momos",
  "Noodles & Thukpa",
  "Tea & Coffee",
  "Himalayan Specials",
  "Bakery",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "steam-momos",
    name: "Steam Momos",
    nepaliName: "म:म",
    category: "Momos",
    price: 169,
    description:
      "Hand-pleated Himalayan dumplings steamed in bamboo baskets, served with roasted tomato-sesame achar.",
    image: "/images/menu-steam-momos.jpg",
    dietary: "Veg / Chicken",
    featured: true,
    note: "House Classic",
  },
  {
    id: "jhol-momos",
    name: "Jhol Momos",
    nepaliName: "झोल म:म",
    category: "Momos",
    price: 199,
    description:
      "Delicate steamed momos resting in a warm, nutty Nepali sesame, tomato, and timur-pepper broth.",
    image: "/images/menu-jhol-momos.jpg",
    dietary: "Veg / Chicken",
    featured: true,
    note: "Kathmandu Favourite",
  },
  {
    id: "kothey-momos",
    name: "Kothey Momos",
    nepaliName: "कोथे म:म",
    category: "Momos",
    price: 219,
    description:
      "Half-steamed, half-pan-seared dumplings with crisp golden undersides and smoky mountain chilli oil.",
    image: "/images/food-still-warm.jpg",
    dietary: "Veg / Chicken",
    note: "Crisp & Juicy",
  },
  {
    id: "himalayan-thukpa",
    name: "Himalayan Thukpa",
    nepaliName: "थुक्पा",
    category: "Noodles & Thukpa",
    price: 249,
    description:
      "Slow-simmered aromatic vegetable or herb-chicken broth with hand-pulled noodles, greens, and ginger.",
    image: "/images/menu-thukpa.jpg",
    dietary: "Veg / Chicken",
    featured: true,
    note: "Served Piping Hot",
  },
  {
    id: "nepali-style-noodles",
    name: "Nepali Style Noodles",
    category: "Noodles & Thukpa",
    price: 229,
    description:
      "Wok-tossed noodles with crisp mountain cabbage, charred scallions, garlic, and house timur spice.",
    image: "/images/posters/noodle-bowls.jpg",
    dietary: "Veg / Chicken",
  },
  {
    id: "darjeeling-first-flush",
    name: "Darjeeling First Flush Tea",
    category: "Tea & Coffee",
    price: 149,
    description:
      "Single-origin spring harvest leaves steeped gently for floral muscatel notes and a bright amber liquor.",
    image: "/images/menu-darjeeling-tea.jpg",
    dietary: "Vegan",
    featured: true,
    note: "Single Estate",
  },
  {
    id: "himalayan-milk-tea",
    name: "Himalayan Milk Tea",
    category: "Tea & Coffee",
    price: 129,
    description:
      "Velvety slow-brewed Assam and Darjeeling blend infused with crushed green cardamom and warm spice.",
    image: "/images/tea-still-pour.jpg",
    dietary: "Contains Dairy",
  },
  {
    id: "sel-roti",
    name: "Sel Roti",
    nepaliName: "सेल रोटी",
    category: "Himalayan Specials",
    price: 149,
    description:
      "Traditional Nepali ring-shaped rice bread, crisp outside and tender within, paired with spiced aloo achar.",
    image: "/images/menu-sel-roti.jpg",
    dietary: "Vegan",
    featured: true,
    note: "Heritage Recipe",
  },
  {
    id: "himalayan-hot-chocolate",
    name: "Himalayan Hot Chocolate",
    category: "Tea & Coffee",
    price: 189,
    description:
      "Rich dark cocoa whisked with steamed milk, a whisper of cinnamon, and toasted nutmeg.",
    image: "/images/posters/tea-ritual.jpg",
    dietary: "Contains Dairy",
  },
  {
    id: "fresh-butter-croissant",
    name: "Fresh Butter Croissant",
    category: "Bakery",
    price: 159,
    description:
      "Flaky, golden laminated pastry baked each morning to pair with your first pot of Darjeeling tea.",
    image: "/images/posters/food-cinematic.jpg",
    dietary: "Contains Dairy",
  },
];

export const TEA_TASTING_NOTES = [
  {
    title: "First Flush Spring",
    origin: "Kurseong & Darjeeling Slopes",
    notes: "Wildflower aroma, crisp apricot finish, pale golden liquor",
    steep: "3 mins · 85°C",
  },
  {
    title: "Second Flush Muscatel",
    origin: "High-Elevation Ridge Gardens",
    notes: "Warm toasted almond, ripe grape sweetness, amber depth",
    steep: "4 mins · 90°C",
  },
  {
    title: "Spiced Pahadi Chiya",
    origin: "House Comfort Blend",
    notes: "Crushed green cardamom, fresh ginger root, slow-simmered milk",
    steep: "Slow-brewed to order",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    src: "/images/hero-cafe-hills.jpg",
    alt: "Wooden café window frames overlooking misty Himalayan ridges",
    title: "The Window Corner",
    caption: "Warm timber frames and morning mist — our mountain-inspired sanctuary in Kolkata.",
    aspect: "landscape",
  },
  {
    id: "gal-2",
    src: "/images/story-darjeeling-mist.jpg",
    alt: "Misty Darjeeling hill town morning tea house veranda",
    title: "Darjeeling Mornings",
    caption: "The nostalgic hill-town mornings and misty verandas that inspired Pahadi Adda.",
    aspect: "portrait",
  },
  {
    id: "gal-3",
    src: "/images/menu-steam-momos.jpg",
    alt: "Handcrafted steamed momos in a bamboo steamer with tomato-sesame achar",
    title: "Bamboo Steamed Momos",
    caption: "Pleated by hand every morning and served with roasted sesame-tomato achar.",
    aspect: "landscape",
  },
  {
    id: "gal-4",
    src: "/images/tea-still-pour.jpg",
    alt: "Warm Himalayan tea pouring into a ceramic cup",
    title: "The Tea Ritual",
    caption: "Unhurried pours of whole-leaf Darjeeling tea in handmade stoneware.",
    aspect: "portrait",
  },
  {
    id: "gal-5",
    src: "/images/menu-darjeeling-tea.jpg",
    alt: "Darjeeling First Flush tea in a speckled stoneware cup",
    title: "First Flush Harvest",
    caption: "Floral spring-harvest leaves steeped gently on warm linen and teak.",
    aspect: "landscape",
  },
  {
    id: "gal-6",
    src: "/images/menu-thukpa.jpg",
    alt: "Comforting bowl of Himalayan Thukpa noodle soup",
    title: "Aromatic Thukpa",
    caption: "Hand-pulled noodles in slow-simmered mountain broth for rainy Kolkata evenings.",
    aspect: "portrait",
  },
  {
    id: "gal-7",
    src: "/images/menu-jhol-momos.jpg",
    alt: "Bowl of Nepali Jhol Momos in golden sesame-tomato broth",
    title: "Comforting Jhol",
    caption: "Steamed dumplings bathed in warm spiced sesame-tomato broth.",
    aspect: "landscape",
  },
  {
    id: "gal-8",
    src: "/images/menu-sel-roti.jpg",
    alt: "Traditional Nepali Sel Roti stacked on a wooden board with spiced achar",
    title: "Heritage Sel Roti",
    caption: "Crisp ring-shaped Nepali rice bread served with spiced potato-sesame achar.",
    aspect: "landscape",
  },
];
