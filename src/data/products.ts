import type { Product } from "../types/product";

// Photos are CC0 Unsplash images hosted on Wikimedia Commons; each links to its source page.
export const products: Product[] = [
  {
    id: "studio-headphones",
    name: "Studio headphones",
    description: "Open-back headphones with a padded headband and a long cable for the desk.",
    priceInCents: 9900,
    rating: 5,
    image: {
      url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Grado_Headphones_SR80e_%28Unsplash%29.jpg/960px-Grado_Headphones_SR80e_%28Unsplash%29.jpg",
      alt: "Studio headphones",
      credit: "Michael Mroczek",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Grado_Headphones_SR80e_(Unsplash).jpg",
    },
  },
  {
    id: "smartwatch",
    name: "Smartwatch",
    description: "A square-face watch that tracks steps, sleep and notifications.",
    priceInCents: 19900,
    rating: 4,
    image: {
      url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Apple_watch_on_side_%28Unsplash%29.jpg/960px-Apple_watch_on_side_%28Unsplash%29.jpg",
      alt: "Smartwatch",
      credit: "Jens Kreuter",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Apple_watch_on_side_(Unsplash).jpg",
    },
  },
  {
    id: "knit-running-sneakers",
    name: "Knit running sneakers",
    description: "Breathable knit uppers on a cushioned sole.",
    priceInCents: 8900,
    rating: 4,
    image: {
      url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Houston_sneakers_%28Unsplash%29.jpg/960px-Houston_sneakers_%28Unsplash%29.jpg",
      alt: "Knit running sneakers",
      credit: "Ayo Ogunseinde",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Houston_sneakers_(Unsplash).jpg",
    },
  },
  {
    id: "film-camera",
    name: "Film camera",
    description: "A plastic medium-format camera for square, soft-focus shots.",
    priceInCents: 5900,
    rating: 3,
    image: {
      url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Vintage_Camera_%28Unsplash%29.jpg/960px-Vintage_Camera_%28Unsplash%29.jpg",
      alt: "Film camera",
      credit: "James Bold",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Vintage_Camera_(Unsplash).jpg",
    },
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    description: "Classic frames with dark lenses.",
    priceInCents: 3900,
    rating: 4,
    image: {
      url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/RayBan_sunglasses_%28Unsplash%29.jpg/960px-RayBan_sunglasses_%28Unsplash%29.jpg",
      alt: "Sunglasses",
      credit: "Ethan Robertson",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:RayBan_sunglasses_(Unsplash).jpg",
    },
  },
  {
    id: "canvas-backpack",
    name: "Canvas backpack",
    description: "A boxy everyday backpack with a zip-around opening.",
    priceInCents: 7500,
    rating: 5,
    image: {
      url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Fjallraven_Kanken_backpack_%28Unsplash%29.jpg/960px-Fjallraven_Kanken_backpack_%28Unsplash%29.jpg",
      alt: "Canvas backpack",
      credit: "Mitchell Orr",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Fjallraven_Kanken_backpack_(Unsplash).jpg",
    },
  },
  {
    id: "desk-speaker",
    name: "Desk speaker",
    description: "A compact speaker for music at your desk.",
    priceInCents: 14900,
    rating: 4,
    image: {
      url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Bose_speaker_%28Unsplash%29.jpg/960px-Bose_speaker_%28Unsplash%29.jpg",
      alt: "Desk speaker",
      credit: "Gabriel Beaudry",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Bose_speaker_(Unsplash).jpg",
    },
  },
  {
    id: "enamel-mug",
    name: "Enamel mug",
    description: "A camp-style enamel mug that shrugs off drops.",
    priceInCents: 1200,
    rating: 5,
    image: {
      url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Coffee_Mug_%28Unsplash%29.jpg/960px-Coffee_Mug_%28Unsplash%29.jpg",
      alt: "Enamel mug",
      credit: "Ryan Holloway",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Coffee_Mug_(Unsplash).jpg",
    },
  },
];
