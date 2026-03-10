export interface Product {
  id: string;
  name: string;
  category: 't-shirts' | 'hoodies' | 'jackets' | 'accessories' | 'streetwear';
  priceKES: number;
  currency: 'KES';
  description: string;
  scripture?: string;
  images: string[];
  sizes: string[];
  colors: string[];
  stock: number;
  tags: string[];
  newArrival: boolean;
  bestSeller: boolean;
  sale: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "christ-hoodie-001",
    name: "Faith Over Fear Hoodie",
    category: "hoodies",
    priceKES: 5500,
    currency: "KES",
    description: "Premium Christian hoodie with embroidered scripture. Heavyweight cotton blend for ultimate comfort and durability.",
    scripture: "2 Timothy 1:7",
    images: [
      "/input_file_2.png",
      "https://picsum.photos/seed/hoodie1b/800/1000"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Cream"],
    stock: 3,
    tags: ["christian", "faith", "streetwear", "church", "modest"],
    newArrival: true,
    bestSeller: true,
    sale: false
  },
  {
    id: "christ-tee-001",
    name: "Grace & Truth Tee",
    category: "t-shirts",
    priceKES: 2500,
    currency: "KES",
    description: "Minimalist streetwear tee featuring subtle cross embroidery. 100% organic cotton.",
    scripture: "John 1:14",
    images: [
      "https://picsum.photos/seed/streetwear-tee-front/800/1000",
      "https://picsum.photos/seed/streetwear-tee-back/800/1000"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black"],
    stock: 15,
    tags: ["christian", "minimalist", "t-shirt", "summer"],
    newArrival: true,
    bestSeller: false,
    sale: false
  },
  {
    id: "christ-jacket-001",
    name: "Armor of God Bomber",
    category: "jackets",
    priceKES: 9000,
    currency: "KES",
    description: "High-end bomber jacket with 'Armor of God' detailing on the back. Water-resistant and stylish.",
    scripture: "Ephesians 6:11",
    images: [
      "/input_file_1.png",
      "https://picsum.photos/seed/bomber-detail/800/1000"
    ],
    sizes: ["M", "L", "XL"],
    colors: ["Olive", "Black"],
    stock: 5,
    tags: ["outerwear", "streetwear", "premium", "winter"],
    newArrival: false,
    bestSeller: true,
    sale: false
  },
  {
    id: "christ-hoodie-002",
    name: "Worship Street Hoodie",
    category: "hoodies",
    priceKES: 5500,
    currency: "KES",
    description: "Oversized fit hoodie designed for comfort during worship and daily wear.",
    scripture: "Psalm 95:1",
    images: [
      "https://picsum.photos/seed/oversized-hoodie-grey/800/1000",
      "https://picsum.photos/seed/oversized-hoodie-navy/800/1000"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey", "Navy"],
    stock: 2,
    tags: ["worship", "comfort", "hoodie", "oversized"],
    newArrival: false,
    bestSeller: false,
    sale: true
  },
  {
    id: "christ-acc-001",
    name: "Chrome Cross Pendant",
    category: "accessories",
    priceKES: 3500,
    currency: "KES",
    description: "Stainless steel cross pendant inspired by luxury streetwear aesthetics.",
    images: [
      "/input_file_0.png",
      "https://picsum.photos/seed/cross2/800/1000"
    ],
    sizes: ["One Size"],
    colors: ["Silver"],
    stock: 10,
    tags: ["jewelry", "cross", "accessory"],
    newArrival: true,
    bestSeller: true,
    sale: false
  }
];
