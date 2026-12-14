// Central content model for Richlum's brands.
// Replace `image: null` with a real path (e.g. "/images/mastiyarri/hero.jpg")
// once assets are ready — every ImagePlaceholder falls back gracefully.

export const brands = [
  {
    slug: "mastiyarri",
    name: "Mastiyaari",
    tone: "mastiyarri",
    tagline: "The Joy of Indian Mouth Freshness",
    description:
      "Mastiyaari is our consumer-focused brand offering mouth fresheners and mukhwas products inspired by Indian tastes, traditions and contemporary preferences. The brand aims to bring variety, freshness and enjoyable flavours to everyday mouth-freshening occasions.",
    shortDescription: "Har yaari ki masti — tasty ₹1 meetha masala mouth freshener pouches, made for every moment with friends.",
    seal: "M",
    image: "/images/hero/mastiyarri-top.jpeg",
    bigImage: { src: "/images/products/mastiyarri/mastiyarri.jpeg", name: "Mastiyarri" },
    logo: null,
    categories: [
      { name: "", description: "", image: null },
      { name: "", description: "", image: null },
      { name: "", description: "", image: null },
      { name: "", description: "", image: null },
      { name: "", description: "", image: null },
      { name: "", description: "", image: null },
    ],
    products: [
      { name: "Mastiyarri", category: "Mukhwas", description: "", image: "/images/products/mastiyarri/mastiyarri.jpeg" },
    ],
  },
  {
    slug: "servora",
    name: "Servora",
    tone: "servora",
    tagline: "Your Table Companion",
    description:
      "Servora is our HoReCa-focused brand created for hotels, restaurants, cafés and food-service businesses. The brand focuses on practical, hygienic and professionally presented food-service products designed for everyday hospitality requirements.",
    shortDescription: "Premium mukhwas in 1 kg professional packs — refreshing, digestive and long-lasting, built for hotels, restaurants and cafés.",
    seal: "S",
    image: "/images/hero/servora-top.jpeg",
    bigImage: { src: "/images/products/servora/manpasand-mukhwas.png", name: "Manpasand Mukhwas" },
    // Brands page shows only these 6 small tiles (all products still show on Products page)
    tileNames: ["Satarangi Mukhwas", "Chulbuli Big", "Jet Mukhwas", "Dil Bahar", "Churi Saunf", "Green Deluxe Mukhwas"],
    logo: null,
    // Salted / Sweet tags shown on the Products page when Servora is selected
    tags: ["Salted Mukhwas", "Sweet Mukhwas"],
    categories: [
      { name: "CLASSIC FAVOURITES", description: "", image: null },
      { name: "CRAFTED SPECIALTIES", description: "", image: null },
      { name: "SIGNATURE BLENDS", description: "", image: null },
      { name: "SWEET PAAN", description: "", image: null },
    ],
    products: [
      { name: "White Mint Khacha", category: "CLASSIC FAVOURITES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/white-mint-khacha.png" },
      { name: "White Mint Plain", category: "CLASSIC FAVOURITES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/white-mint-plain.png" },
      { name: "Brown Mint Khacha", category: "CLASSIC FAVOURITES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/brown-mint-khacha.png" },
      { name: "Brown Mint Plain", category: "CLASSIC FAVOURITES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/brown-mint-plain.png" },
      { name: "Chulbuli Big", category: "CLASSIC FAVOURITES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/chulbuli-big.png" },
      { name: "White Mix", category: "CLASSIC FAVOURITES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/white-mix.png" },
      { name: "Madrasi Mix", category: "CLASSIC FAVOURITES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/madrasi-mix.png" },
      { name: "Haldi Roasted Saunf", category: "CLASSIC FAVOURITES", type: "Salted Mukhwas", description: "", image: "/images/products/servora/haldi-roasted-saunf.png" },
      { name: "Jet Mukhwas", category: "CRAFTED SPECIALTIES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/jet-mukhwas.png" },
      { name: "Rim-Zim", category: "CRAFTED SPECIALTIES", type: "Salted Mukhwas", description: "", image: "/images/products/servora/rim-zim.png" },
      { name: "Satarangi Mukhwas", category: "CRAFTED SPECIALTIES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/satarangi-mukhwas.png" },
      { name: "Green Deluxe Mukhwas", category: "CRAFTED SPECIALTIES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/green-deluxe-mukhwas.png" },
      { name: "Haldi Panchrang Mukhwas", category: "CRAFTED SPECIALTIES", type: "Salted Mukhwas", description: "", image: "/images/products/servora/haldi-panchrang-mukhwas.png" },
      { name: "Disco Mukhwas", category: "CRAFTED SPECIALTIES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/disco-mukhwas.png" },
      { name: "Chocolate Khacha", category: "CRAFTED SPECIALTIES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/chocolate-khacha.png" },
      { name: "Dil Bahar", category: "CRAFTED SPECIALTIES", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/dil-bahar.png" },
      { name: "Digestive Mukhwas Mix", category: "CRAFTED SPECIALTIES", type: "Salted Mukhwas", description: "", image: "/images/products/servora/digestive-mukhwas-mix-2.png" },
      { name: "Rajastani Mukhwas", category: "SIGNATURE BLENDS", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/rajastani-mukhwas.png" },
      { name: "Elaichi Saunf", category: "SIGNATURE BLENDS", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/elaichi-saunf.png" },
      { name: "Manpasand Mukhwas", category: "SIGNATURE BLENDS", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/manpasand-mukhwas.png" },
      { name: "Authentic Mukhwas", category: "SIGNATURE BLENDS", type: "Salted Mukhwas", description: "", image: "/images/products/servora/authentic-mukhwas.png" },
      { name: "Churi Saunf", category: "SIGNATURE BLENDS", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/churi-saunf.png" },
      { name: "Kesar Mava Paan", category: "SWEET PAAN", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/paan/kesar-mava-paan.png" },
      { name: "Banarasi Paan", category: "SWEET PAAN", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/paan/banarasi-paan.png" },
      { name: "Paan Anguri", category: "SWEET PAAN", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/paan/paan-anguri.png" },
      { name: "Maghai Paan", category: "SWEET PAAN", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/paan/maghai-paan.png" },
      { name: "Kalkatta Masala Paan", category: "SWEET PAAN", type: "Sweet Mukhwas", description: "", image: "/images/products/servora/paan/kalkatta-masala-paan.png" },
    ],
  },
  {
    slug: "freshilla",
    name: "Freshilla",
    tone: "freshilla",
    tagline: "Light, clean, always fresh",
    description:
      "Freshilla is Richlum's line for freshness-first moments — mouth fresheners, palate cleansers and light everyday essentials made to feel crisp, clean and considered.",
    shortDescription: "Refresh. Relish. Repeat. — Premium mukhwas in jars, made with care.",
    seal: "F",
    image: "/images/hero/freshilla-top.jpeg",
    bigImage: { src: "/images/products/freshilla/manpasand-mukhwas.png", name: "Manpasand Mukhwas" },
    logo: null,
    categories: [
      {
        name: "",
        description: "",
        image: null,
      },
      {
        name: "",
        description: "",
        image: null,
      },
      {
        name: "",
        description: "",
        image: null,
      },
    ],
    products: [
      { name: "Chulbuli Saunf", category: "Mukhwas", description: "", image: "/images/products/freshilla/chulbuli-saunf.png" },
      { name: "Churi Saunf", category: "Mukhwas", description: "", image: "/images/products/freshilla/churi-saunf.png" },
      { name: "Dilbahar Mukhwas", category: "Mukhwas", description: "", image: "/images/products/freshilla/dilbahar-mukhwas.png" },
      { name: "Green deluxe Mukhws", category: "Mukhwas", description: "", image: "/images/products/freshilla/green-deluxe-mukhws.png" },
      { name: "Jet Mukhwas", category: "Mukhwas", description: "", image: "/images/products/freshilla/jet-mukhwas.png" },
      { name: "Satrangi Mukhwas", category: "Mukhwas", description: "", image: "/images/products/freshilla/satrangi-mukhwas.png" },
      { name: "Manpasand Mukhwas", category: "Mukhwas", description: "", image: "/images/products/freshilla/manpasand-mukhwas.png" },
    ],
  },
  {
    slug: "sachets",
    name: "Sachets",
    tone: "sachets",
    hideOnHome: true,
    tagline: "Portion packs, perfectly measured",
    description:
      "Single-serve sachets of salt, sugar, pepper and seasonings — hygienic, portion-controlled packs made for hotels, restaurants, cafés and food-service businesses.",
    shortDescription: "Hygienic single-serve sachets for every table.",
    seal: "S",
    image: "/images/products/sachets/white-sugar.png",
    bigImage: { src: "/images/products/sachets/white-sugar.png", name: "White Sugar" },
    logo: null,
    categories: [],
    products: [
      { name: "White Sugar", category: "Sachets", description: "", image: "/images/products/sachets/white-sugar.png" },
      { name: "Salt", category: "Sachets", description: "", image: "/images/products/sachets/salt.png" },
      { name: "Black Pepper", category: "Sachets", description: "", image: "/images/products/sachets/black-pepper.png" },
      { name: "Oregano", category: "Sachets", description: "", image: "/images/products/sachets/oregano.png" },
      { name: "Pizza Seasoning", category: "Sachets", description: "", image: "/images/products/sachets/pizza-seasoning.png" },
      { name: "Chilli Flakes", category: "Sachets", description: "", image: "/images/products/sachets/chilli-flakes.png" },
    ],
  },
];

// Home page shows only these brands (Sachets lives in the Brands tab / Products only)
export const homeBrands = brands.filter((b) => !b.hideOnHome);

export const getBrand = (slug) => brands.find((b) => b.slug === slug);

// Featured on the home page "closer look" section, in this order
export const featuredNames = [
  ["freshilla", "Satrangi Mukhwas"],
  ["freshilla", "Chulbuli Saunf"],
  ["freshilla", "Manpasand Mukhwas"],
  ["servora", "Satarangi Mukhwas"],
  ["servora", "Chulbuli Big"],
  ["servora", "Manpasand Mukhwas"],
];

export const allProducts = brands.flatMap((b) =>
  b.products.map((p) => ({ ...p, brand: b.name, brandSlug: b.slug, tone: b.tone }))
);

export const stats = [
  { value: 3, suffix: "", label: "Brands" },
  { value: 40, suffix: "+", label: "Products & varieties" },
  { value: "PAN", suffix: "", label: "India Supply" },
  { value: 100, suffix: "%", label: "In-house quality checks" },
];

export const featuredProducts = featuredNames
  .map(([slug, name]) => allProducts.find((p) => p.brandSlug === slug && p.name === name))
  .filter(Boolean);

// Brands page: everything except the big hero image goes in the small tiles
export const smallTiles = (brand) => {
  const rest = brand.products.filter((p) => p.image !== brand.bigImage?.src);
  return brand.tileNames ? brand.tileNames.map((n) => rest.find((p) => p.name === n)).filter(Boolean) : rest;
};
