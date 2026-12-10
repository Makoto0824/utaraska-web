import {
  HOERU_TORA_US_BLACK_OFFERS,
  HOERU_TORA_US_WHITE_OFFERS,
} from './hoeruToraAmazonUs';

/** Amazon.com listings for /odd/en. One design, every item type. */
export type EnWear =
  | 'tshirt'
  | 'longsleeve'
  | 'sweat'
  | 'hoodie'
  | 'ziphoodie'
  | 'cap'
  | 'bag'
  | 'jersey'
  | 'other';

export type EnOffer = {
  name: string;
  price: string;
  asin: string;
  category: EnWear;
};

export const EN_WEAR_FILTERS: { id: EnWear | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tshirt', label: 'T-Shirt' },
  { id: 'longsleeve', label: 'Long Sleeve' },
  { id: 'sweat', label: 'Sweatshirt' },
  { id: 'hoodie', label: 'Hoodie' },
  { id: 'ziphoodie', label: 'Zip Hoodie' },
  { id: 'cap', label: 'Cap' },
  { id: 'bag', label: 'Bag' },
  { id: 'jersey', label: 'Jersey' },
  { id: 'other', label: 'Other' },
];

/** Full item list for designs already on the page. Replaces that card's buy buttons. */
export const EN_US_OFFERS: Record<number, EnOffer[]> = {
  118: [
    { name: "Crop Top", price: "$21.99", asin: "B0H38H4VJL", category: "other" },
    { name: "Heavyweight T-Shirt", price: "$21.99", asin: "B0GT1WZC9N", category: "other" },
    { name: "Raglan Tee", price: "$23.99", asin: "B0H2YQGZYW", category: "other" },
    { name: "T-Shirt", price: "$18.99", asin: "B0FYR7YBSW", category: "tshirt" },
    { name: "Tri-Blend", price: "$20.99", asin: "B0GT1HK713", category: "other" },
    { name: "Long Sleeve", price: "$22.99", asin: "B0H2YLJCT3", category: "longsleeve" },
    { name: "Crop Sweatshirt", price: "$35.99", asin: "B0HF6ZLYTG", category: "sweat" },
    { name: "Heavyweight Sweatshirt", price: "$35.99", asin: "B0H38BM1LT", category: "sweat" },
    { name: "Sweatshirt", price: "$31.99", asin: "B0H38F5HYS", category: "sweat" },
    { name: "Hoodie", price: "$31.99", asin: "B0G5RRGTD7", category: "hoodie" },
    { name: "Performance Hoodie", price: "$36.99", asin: "B0HF797TKD", category: "hoodie" },
    { name: "Zip Hoodie", price: "$33.99", asin: "B0G5S1C8FK", category: "ziphoodie" },
    { name: "Baseball Cap", price: "$19.99", asin: "B0HF8JZHM4", category: "cap" },
    { name: "Sun Visor", price: "$17.99", asin: "B0HF87728B", category: "cap" },
    { name: "Trucker Hat", price: "$19.99", asin: "B0HF8F4BH9", category: "cap" },
  ],
  128: [
    { name: "T-Shirt", price: "$18.99", asin: "B0GMCTD7CN", category: "tshirt" },
    { name: "Heavyweight T-Shirt", price: "$21.99", asin: "B0GSG567NY", category: "other" },
    { name: "Hoodie", price: "$31.99", asin: "B0GQQFC219", category: "hoodie" },
    { name: "Long Sleeve", price: "$21.99", asin: "B0GQQ6X3DT", category: "longsleeve" },
    { name: "Raglan Tee", price: "$23.99", asin: "B0GSLJ37Y6", category: "other" },
    { name: "Sweatshirt", price: "$31.99", asin: "B0GQQCNGD3", category: "sweat" },
    { name: "Tank Top", price: "$18.99", asin: "B0GSLQ1GLX", category: "other" },
    { name: "Tri-Blend", price: "$20.99", asin: "B0GSGCQLQN", category: "other" },
    { name: "V-Neck", price: "$18.99", asin: "B0GSG8CQLB", category: "other" },
    { name: "Zip Hoodie", price: "$33.99", asin: "B0GSBD7V5W", category: "ziphoodie" },
  ],
  121: [
    { name: "T-Shirt", price: "$18.99", asin: "B0HTCPQZC9", category: "tshirt" },
    { name: "T-Shirt", price: "$18.99", asin: "B0G5GSJ8FW", category: "tshirt" },
    { name: "Backpack", price: "$42.99", asin: "B0HR5K4TD7", category: "bag" },
    { name: "Baseball Cap", price: "$19.99", asin: "B0HR1G28PF", category: "cap" },
    { name: "Baseball Jersey", price: "$29.99", asin: "B0HQVJYCFP", category: "jersey" },
    { name: "Basketball Jersey", price: "$24.99", asin: "B0HQV51NG9", category: "jersey" },
    { name: "Crop Sweatshirt", price: "$35.99", asin: "B0HQXDXJ17", category: "sweat" },
    { name: "Crop Top", price: "$21.99", asin: "B0HQXH8MP4", category: "other" },
    { name: "Crossbody Bag", price: "$24.99", asin: "B0HRCFVMVS", category: "bag" },
    { name: "Heavyweight Sweatshirt", price: "$35.99", asin: "B0HQXGBPH3", category: "sweat" },
    { name: "Heavyweight T-Shirt", price: "$21.99", asin: "B0GSRWL3KL", category: "other" },
    { name: "Hoodie", price: "$31.99", asin: "B0G5L9YJWP", category: "hoodie" },
    { name: "Long Sleeve", price: "$21.99", asin: "B0HG3CDB5T", category: "longsleeve" },
    { name: "Performance Hoodie", price: "$36.99", asin: "B0HR1F2N9X", category: "hoodie" },
    { name: "Soccer Jersey", price: "$29.99", asin: "B0HQVH4GZ6", category: "jersey" },
    { name: "Sun Visor", price: "$17.99", asin: "B0HR5RS348", category: "cap" },
    { name: "Sweatshirt", price: "$31.99", asin: "B0GSRDWJ83", category: "sweat" },
    { name: "Tank Top", price: "$18.99", asin: "B0H7QRWSSN", category: "other" },
    { name: "Tri-Blend", price: "$20.99", asin: "B0H7QLCYTD", category: "other" },
    { name: "Trucker Hat", price: "$19.99", asin: "B0HR1DZN83", category: "cap" },
    { name: "V-Neck", price: "$18.99", asin: "B0H7QRHWTH", category: "other" },
    { name: "Zip Hoodie", price: "$33.99", asin: "B0G5KVYNMK", category: "ziphoodie" },
  ],
  127: [
    { name: "T-Shirt", price: "$18.99", asin: "B0GLDN2KQV", category: "tshirt" },
  ],
  104: [
    { name: "Crop Top", price: "$21.99", asin: "B0HRV4XWZY", category: "other" },
    { name: "Heavyweight T-Shirt", price: "$21.99", asin: "B0HL9C4GJY", category: "other" },
    { name: "Performance T-Shirt", price: "$14.99", asin: "B0HRKJ3163", category: "other" },
    { name: "Raglan Tee", price: "$23.99", asin: "B0HRPXK51B", category: "other" },
    { name: "T-Shirt", price: "$18.99", asin: "B0G6L1RVHF", category: "tshirt" },
    { name: "Tri-Blend", price: "$20.99", asin: "B0HK8NQR64", category: "other" },
    { name: "V-Neck", price: "$18.99", asin: "B0HL92BWWV", category: "other" },
    { name: "Long Sleeve", price: "$21.99", asin: "B0HRQ4GF3J", category: "longsleeve" },
    { name: "Crop Sweatshirt", price: "$35.99", asin: "B0HRTK1RSD", category: "sweat" },
    { name: "Heavyweight Sweatshirt", price: "$35.99", asin: "B0HRTH6WRJ", category: "sweat" },
    { name: "Sweatshirt", price: "$31.99", asin: "B0HRTJ3SHZ", category: "sweat" },
    { name: "Hoodie", price: "$31.99", asin: "B0G6L7K3CN", category: "hoodie" },
    { name: "Performance Hoodie", price: "$36.99", asin: "B0HRVGBTG9", category: "hoodie" },
    { name: "Zip Hoodie", price: "$33.99", asin: "B0HRV9C5WV", category: "ziphoodie" },
    { name: "Baseball Cap", price: "$19.99", asin: "B0HRZTB9WR", category: "cap" },
    { name: "Sun Visor", price: "$17.99", asin: "B0HS55WXNQ", category: "cap" },
    { name: "Trucker Hat", price: "$19.99", asin: "B0HS547ZQZ", category: "cap" },
    { name: "Backpack", price: "$42.99", asin: "B0HS52JXNL", category: "bag" },
    { name: "Crossbody Bag", price: "$24.99", asin: "B0HSBZHW3C", category: "bag" },
    { name: "Baseball Jersey", price: "$29.99", asin: "B0HRK6YXK1", category: "jersey" },
    { name: "Basketball Jersey", price: "$24.99", asin: "B0HRPPSHK9", category: "jersey" },
    { name: "Soccer Jersey", price: "$29.99", asin: "B0HRK8TQ7M", category: "jersey" },
    { name: "Polo", price: "$21.99", asin: "B0HRZBFTQV", category: "other" },
    { name: "Quarter-Zip", price: "$21.99", asin: "B0HRZT8N42", category: "other" },
    { name: "Tank Top", price: "$16.99", asin: "B0HL9HXX32", category: "other" },
  ],
  119: [
    { name: "T-Shirt", price: "$18.99", asin: "B0G4VXCS9D", category: "tshirt" },
    { name: "Tri-Blend", price: "$20.99", asin: "B0G4VWT9M4", category: "other" },
  ],
  106: [{ name: "T-Shirt", price: "$18.99", asin: "B0FHDP4FR6", category: "tshirt" }],
  337: [...HOERU_TORA_US_WHITE_OFFERS],
  338: [...HOERU_TORA_US_BLACK_OFFERS],
};

export type EnExtraDesign = {
  id: number;
  title: string;
  image: string;
  designImage?: string;
  carouselImages?: string[];
  videoUrl?: string;
  features: [string, string];
  description: string;
  offers: EnOffer[];
};

export const EN_US_EXTRA_DESIGNS: EnExtraDesign[] = [
  {
    id: 335,
    title: "Dragon and Tiger Onsen",
    image: "/designshelf/images/49_onsen/design.jpg",
    features: ["A dragon and a tiger share a hot-spring scene with Mount Fuji.", "Sold on Amazon.com by Yuru Style Japan."],
    description: "The same illustration is sold as shirts, caps, bags, and other items on Amazon.com.",
    offers: [
    { name: "Crop Top", price: "$21.99", asin: "B0HP8T7XCR", category: "other" },
    { name: "Heavyweight T-Shirt", price: "$21.99", asin: "B0HN3L1FR7", category: "other" },
    { name: "Performance T-Shirt", price: "$14.99", asin: "B0HNTSZCF8", category: "other" },
    { name: "Raglan Tee", price: "$23.99", asin: "B0HNZHZRQL", category: "other" },
    { name: "T-Shirt", price: "$18.99", asin: "B0HN3VJMSC", category: "tshirt" },
    { name: "Tri-Blend", price: "$20.99", asin: "B0HN98MVBQ", category: "other" },
    { name: "V-Neck", price: "$18.99", asin: "B0HN92SS4W", category: "other" },
    { name: "Long Sleeve", price: "$21.99", asin: "B0HNZCMSVF", category: "longsleeve" },
    { name: "Crop Sweatshirt", price: "$35.99", asin: "B0HP1WMBKJ", category: "sweat" },
    { name: "Heavyweight Sweatshirt", price: "$35.99", asin: "B0HP1JHXH6", category: "sweat" },
    { name: "Sweatshirt", price: "$31.99", asin: "B0HP1PGXBR", category: "sweat" },
    { name: "Hoodie", price: "$31.99", asin: "B0HP8P2B25", category: "hoodie" },
    { name: "Performance Hoodie", price: "$36.99", asin: "B0HPBF83ZG", category: "hoodie" },
    { name: "Zip Hoodie", price: "$33.99", asin: "B0HP8YQYGK", category: "ziphoodie" },
    { name: "Baseball Cap", price: "$19.99", asin: "B0HPGKRF72", category: "cap" },
    { name: "Sun Visor", price: "$17.99", asin: "B0HPKSK6ZZ", category: "cap" },
    { name: "Trucker Hat", price: "$19.99", asin: "B0HPGJBZJM", category: "cap" },
    { name: "Backpack", price: "$42.99", asin: "B0HPKK33CT", category: "bag" },
    { name: "Crossbody Bag", price: "$24.99", asin: "B0HPP7Z15L", category: "bag" },
    { name: "Baseball Jersey", price: "$29.99", asin: "B0HNTKZCL8", category: "jersey" },
    { name: "Basketball Jersey", price: "$24.99", asin: "B0HNZLZYBF", category: "jersey" },
    { name: "Soccer Jersey", price: "$29.99", asin: "B0HNTNNGX6", category: "jersey" },
    { name: "Jacket", price: "$44.99", asin: "B0HPGSM7QF", category: "other" },
    { name: "Polo", price: "$21.99", asin: "B0HPBGVRZX", category: "other" },
    { name: "Quarter-Zip", price: "$21.99", asin: "B0HPBH7CS3", category: "other" },
    { name: "Tank Top", price: "$16.99", asin: "B0HN96YPQW", category: "other" },
    ],
  },

  {
    id: 334,
    title: "Ramen Tiger",
    image: "/designshelf/images/50_ramen_tiger/design.jpg",
    features: ["A tiger slurps noodles from a red ramen bowl.", "Sold on Amazon.com by Yuru Style Japan."],
    description: "A food illustration for ramen fans and tiger fans.",
    offers: [
    { name: "T-Shirt", price: "$18.99", asin: "B0HSQFBQ12", category: "tshirt" },
    ],
  },
  {
    id: 336,
    title: "Face-to-Face Sumo",
    image: "/designshelf/images/51_sumo/design.jpg",
    features: ["Two sumo wrestlers face each other with kanji and katakana.", "Sold on Amazon.com by Yuru Style Japan."],
    description: "A sumo graphic in a seal-like layout.",
    offers: [
    { name: "Tri-Blend", price: "$20.99", asin: "B0GRCB6WXX", category: "other" },
    { name: "V-Neck", price: "$18.99", asin: "B0GRCM1RND", category: "other" },
    { name: "Tank Top", price: "$18.99", asin: "B0GRC84Y37", category: "other" },
    ],
  },
  {
    id: 339,
    title: "Dragon and Tiger (Sukajan Style)",
    image: "/designshelf/images/55_ryu_tora_sukajan/model_tshirt_men.jpg",
    designImage: "/designshelf/images/55_ryu_tora_sukajan/design.jpg",
    carouselImages: [
      "/designshelf/images/55_ryu_tora_sukajan/model_tshirt_men.jpg",
      "/designshelf/images/55_ryu_tora_sukajan/model_tshirt_women.jpg",
      "/designshelf/images/55_ryu_tora_sukajan/design.jpg",
    ],
    videoUrl:
      "https://www.instagram.com/p/DgxW8ORkyzE/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    features: [
      "Dragon and tiger in a sukajan-inspired pop Japanese graphic.",
      "Sold on Amazon.com by Yuru Style Japan.",
    ],
    description: "A dragon-and-tiger motif in a relaxed sukajan-style layout, available across multiple apparel types on Amazon.com.",
    offers: [
      { name: "T-Shirt", price: "$18.99", asin: "B0HTCGLGBF", category: "tshirt" },
      { name: "Long Sleeve", price: "$21.99", asin: "B0HTCKM2BK", category: "longsleeve" },
      { name: "Sweatshirt", price: "$31.99", asin: "B0HTCJGH9R", category: "sweat" },
      { name: "Hoodie", price: "$31.99", asin: "B0HTC7B2MQ", category: "hoodie" },
      { name: "Zip Hoodie", price: "$33.99", asin: "B0HTCFKCZH", category: "ziphoodie" },
    ],
  },
  {
    id: 340,
    title: "Dragon God (Sukajan Style)",
    image: "/designshelf/images/56_ryujin_sukajan/design.jpg",
    features: [
      "Dragon and sacred pearl in a sukajan-style Japanese pop motif.",
      "Sold on Amazon.com by Yuru Style Japan.",
    ],
    description: "Ryujin-inspired dragon art sized for a chest-center graphic on everyday tees.",
    offers: [{ name: "T-Shirt", price: "$18.99", asin: "B0HVFJ3X2P", category: "tshirt" }],
  },
  {
    id: 341,
    title: "Cute Okinawan Shisa Guardian Lions",
    image: "/designshelf/images/52_shisa/design.jpg",
    features: [
      "A pair of shisa facing each other in a folk-art inspired layout.",
      "Sold on Amazon.com by Yuru Style Japan.",
    ],
    description: "Okinawan guardian lions in a playful, relaxed illustration style.",
    offers: [{ name: "T-Shirt", price: "$18.99", asin: "B0HVD7QSBN", category: "tshirt" }],
  },
  {
    id: 342,
    title: "Japanese Lion Dance (Shishimai)",
    image: "/designshelf/images/53_shishimai/design.jpg",
    features: [
      "New Year lion dance motif in a pop Japanese illustration.",
      "Sold on Amazon.com by Yuru Style Japan.",
    ],
    description: "Shishimai lions for fans of Japanese festivals and lucky motifs.",
    offers: [{ name: "T-Shirt", price: "$18.99", asin: "B0HVFVL362", category: "tshirt" }],
  },
  {
    id: 343,
    title: "Sugar Skull with Flowers",
    image: "/designshelf/images/54_sugar_skull/model_tshirt.jpg",
    designImage: "/designshelf/images/54_sugar_skull/design.jpg",
    carouselImages: [
      "/designshelf/images/54_sugar_skull/model_tshirt.jpg",
      "/designshelf/images/54_sugar_skull/design.jpg",
    ],
    features: [
      "Colorful sugar skull and floral graphic (distinct from Calavera kanji designs).",
      "Sold on Amazon.com by Yuru Style Japan.",
    ],
    description: "Day-of-the-dead inspired skull art with bright florals.",
    offers: [{ name: "T-Shirt", price: "$18.99", asin: "B0HVDJ533K", category: "tshirt" }],
  },
  {
    id: 344,
    title: "Face-to-Face Lions",
    image: "/designshelf/images/57_lion_pair/design.jpg",
    features: [
      "Two lions facing each other in a humorous animal graphic.",
      "Sold on Amazon.com by Yuru Style Japan.",
    ],
    description: "King of beasts motif in a relaxed, playful composition.",
    offers: [{ name: "T-Shirt", price: "$18.99", asin: "B0HVDF5TWR", category: "tshirt" }],
  },
  {
    id: 345,
    title: "Dogs with Bones",
    image: "/designshelf/images/58_dog_bone/design.jpg",
    features: [
      "Two dogs with bones in a cute animal illustration.",
      "Sold on Amazon.com by Yuru Style Japan.",
    ],
    description: "Pet-friendly humor graphic for everyday wear.",
    offers: [{ name: "T-Shirt", price: "$18.99", asin: "B0HVDFH89F", category: "tshirt" }],
  },
];
