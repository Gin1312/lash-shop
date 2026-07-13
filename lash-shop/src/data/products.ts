import logoImage from "@assets/0_57c0cd2e-ed0d-41f3-85f8-624f0f15560b_1783698821589.jpeg";
import aboutFoundersImage from "@assets/generated_images/about-founders.jpg";
import bestsellerBannerImage from "@assets/generated_images/bestseller-banner.jpg";

// Real product photos — uploaded in order
import img01 from "@assets/0_4f09bda5-a5fe-488a-a0ed-2f108e17e5af_1783699866396.jpeg";
import img02 from "@assets/0_50ca97cf-4749-4921-92b1-77c41a4f1c5b_1783699948998.jpeg";
import img03 from "@assets/0_5a76311c-1ae5-4a39-93a6-849658a6f1b9_1783699989727.jpeg";
import img04 from "@assets/0_c35bbde1-e114-4815-b20c-d5f2eb66675d_1783700037114.jpeg";
import img05 from "@assets/0_0d46bdce-9804-4f3f-81b1-5dd06d6e61f8_1783700081712.jpeg";
import img06 from "@assets/0_34f1b37e-8604-4c22-83b5-c76b0989037a_1783700114273.jpeg";
import img07 from "@assets/0_890e81dd-695a-45c6-bb9c-d2055859eb66_1783700145113.jpeg";
import img08 from "@assets/0_801f1ff2-ca6a-4e9b-87a6-e065a618d9aa_1783700174391.jpeg";
import img09 from "@assets/0_327dd093-1fe6-4b04-b817-f884a67fe254_1783700202715.jpeg";
import img10 from "@assets/0_867e88dc-c2b5-4f1c-89e5-9f7d4a9a8a15_1783700238739.jpeg";
import img11 from "@assets/0_13eed1e8-8f30-4c62-ae16-808f63036f52_1783700289373.jpeg";
import img12 from "@assets/0_c03c45c3-673e-4b84-9b9f-f17a3f6f58ac_1783700326775.jpeg";
import img13 from "@assets/0_b0fde12e-252e-4de0-8a03-b774f8558264_1783700359615.jpeg";
import img14 from "@assets/0_64ad5c8d-8ef3-4c82-910b-a51e03e721a2_1783700397819.jpeg";
import img15 from "@assets/0_8ca74641-9af9-4293-85de-d2d9bc234d27_1783700424565.jpeg";
import img16 from "@assets/0_31d0f0a0-5314-4e9d-ab2e-d5fcb3e8403c_1783700461991.jpeg";
import img17 from "@assets/0_728a6a61-fe19-4cc8-a2c2-40897276b1db_1783700492013.jpeg";
import img18 from "@assets/0_66251ea1-9c8b-411b-a12f-a064fb7dfb36_1783700517156.jpeg";
import img19 from "@assets/0_ffd2dac1-3969-43eb-a7f2-6bd9faa1254c_1783700551331.jpeg";
import img20 from "@assets/0_1870890d-359a-4c4e-a78c-9471dcfac7d9_1783700580672.jpeg";
import img21 from "@assets/0_cc04ab05-ce25-47d2-b991-4e165836f1ae_1783700622612.jpeg";

export interface Product {
  id: string;
  name: string;
  category: "Cluster Lash Sets" | "DIY Kits" | "Accessories";
  price: number;
  description: string;
  image: string;
  details: string[];
  bestseller?: boolean;
}

export const CATEGORIES = [
  "All",
  "Cluster Lash Sets",
  "DIY Kits",
  "Accessories",
];

export const PRODUCTS: Product[] = [
  {
    id: "all-in-one-diy-kit",
    name: "All-in-One DIY Cluster Lash Kit",
    category: "DIY Kits",
    price: 110,
    description:
      "This ultimate book-style kit comes with spikes, premium wispy and volume clusters, a dual-ended bond & seal wand, and a lash remover. Perfect for a flawless, custom salon look right at home.",
    image: img01,
    details: [
      "Includes spikes, wispy & volume clusters",
      "Dual-ended bond & seal wand included",
      "Lash remover included",
      "Book-style storage case",
    ],
    bestseller: true,
  },
  {
    id: "mega-volume-book-set",
    name: "Mega Volume Book Lash Set",
    category: "Cluster Lash Sets",
    price: 100,
    description:
      "This mega book-style set features a stunning mix of ultra-fluffy volume clusters and wispy individual extensions. Perfect for creating a customized, dramatic salon finish that stands out.",
    image: img02,
    details: [
      "Ultra-fluffy volume clusters",
      "Wispy individual extensions",
      "Book-style tray for easy storage",
      "Customizable salon-finish look",
    ],
    bestseller: true,
  },
  {
    id: "mega-volume-extension-kit",
    name: "Mega Volume Lash Extension Kit",
    category: "DIY Kits",
    price: 100,
    description:
      "This premium book-style kit features a gorgeous mix of 4DPro, 6DPro, and 10DPro ultra-fluffy volume clusters. Includes a dual-ended bond & seal wand and mixed lengths from 10mm to 16mm.",
    image: img03,
    details: [
      "4DPro, 6DPro, 10DPro volume clusters",
      "Mixed lengths: 10mm – 16mm",
      "Dual-ended bond & seal wand",
      "Book-style kit",
    ],
  },
  {
    id: "clitangel-mixed-set",
    name: "C&Litangel Mixed Cluster Lash Set",
    category: "Cluster Lash Sets",
    price: 80,
    description:
      "This mega lash tray features a diverse mix of styles including ultra-fine single wisps and textured volume clusters. Versatile lengths from 10mm to 20mm for everything from natural to dramatic.",
    image: img04,
    details: [
      "Single wisps & volume clusters",
      "Lengths: 10mm – 20mm",
      "Natural to multi-dimensional looks",
      "Mega tray with high variety",
    ],
  },
  {
    id: "gorgeousneya-kit",
    name: "Gorgeousneya Lash Extension Kit",
    category: "DIY Kits",
    price: 85,
    description:
      "This elegant pink-themed kit features beautifully structured, wispy clusters designed for a clean and sleek finish. Includes matching pink applicator tweezers and mixed lengths (8DP MIX).",
    image: img05,
    details: [
      "Wispy clusters for a clean finish",
      "Pink applicator tweezers included",
      "8DP MIX length variety",
      "Elegant pink-themed packaging",
    ],
  },
  {
    id: "plant-fibre-clusters",
    name: "Fluffy Plant Fibre Lash Clusters",
    category: "Cluster Lash Sets",
    price: 80,
    description:
      "This eco-conscious tray features ultra-soft, lightweight clusters made from premium plant fibres. Intensely fluffy, dramatic texture with lengths from 14mm up to a bold 24mm.",
    image: img06,
    details: [
      "Premium plant fibre material",
      "Lengths: 14mm – 24mm",
      "Ultra-soft and lightweight",
      "High-volume dramatic finish",
    ],
  },
  {
    id: "bond-seal-wands",
    name: "Dual-Ended Lash Bond & Seal Wands",
    category: "Accessories",
    price: 55,
    description:
      "This essential application set features dual-sided wands in a chic light pink design. Step 1: BOND adhesive to secure clusters. Step 2: SEAL formula to lock your lash map for long-lasting wear.",
    image: img07,
    details: [
      "Dual-sided: BOND + SEAL formula",
      "Chic light pink design",
      "Long-lasting secure hold",
      "Essential for cluster lash application",
    ],
  },
  {
    id: "waterproof-lash-glue",
    name: "Waterproof Lash Adhesive",
    category: "Accessories",
    price: 55,
    description:
      "This high-performance, waterproof glue is specially formulated for brows and eyelashes. Allergy-tested and gentle on the skin — your lash looks stay flawlessly in place all day.",
    image: img08,
    details: [
      "Waterproof formula",
      "Allergy-tested & skin-safe",
      "Suitable for brows & lashes",
      "All-day hold",
    ],
    bestseller: true,
  },
  {
    id: "sara-oliver-kit",
    name: "Sara & Oliver DIY Eyelash Extension Kit",
    category: "DIY Kits",
    price: 90,
    description:
      "This all-in-one lash tray features beautifully spaced, wispy DIY clusters for a fresh, natural look. Includes a pink dual-ended bond & seal wand and a fast-removal tube. Mixed lengths: 10mm–16mm.",
    image: img09,
    details: [
      "Wispy DIY clusters",
      "Pink dual-ended bond & seal wand",
      "Fast-removal tube included",
      "Lengths: 10mm – 16mm",
    ],
  },
  {
    id: "jm-oylashes-kit",
    name: "J&M Oylashes DIY Book Plus Lash Kit",
    category: "DIY Kits",
    price: 110,
    description:
      "This ultimate book-style collection features an extensive mix of DIY individual clusters — from classic fine wisps to ultra-fluffy volume clusters. Mixed lengths from a subtle 8mm up to 16mm.",
    image: img10,
    details: [
      "Fine wisps + ultra-fluffy volume clusters",
      "Lengths: 8mm – 16mm",
      "Book-style collection",
      "Perfect for full custom lash maps",
    ],
    bestseller: true,
  },
  {
    id: "multi-style-tray",
    name: "DIY Multi-Style Premium Lash Tray",
    category: "Cluster Lash Sets",
    price: 68,
    description:
      "This diverse mix-and-match tray features three distinct textures: lightweight individual wisps, 8D volume clusters, and ultra-fluffy 10D clusters. Mixed lengths from 10mm to 16mm.",
    image: img11,
    details: [
      "Individual wisps, 8D & 10D clusters",
      "Lengths: 10mm – 16mm",
      "Three distinct textures",
      "Great for dimensional lash maps",
    ],
  },
  {
    id: "fluffy-volume-extensions",
    name: "DIY Fluffy Volume Lash Extensions",
    category: "Cluster Lash Sets",
    price: 68,
    description:
      "This mega lash tray features ultra-fluffy, dense 100P volume clusters designed for a full, bold finish. Mixed lengths from 12mm up to 20mm in a classic C curl.",
    image: img12,
    details: [
      "Ultra-fluffy 100P volume clusters",
      "Classic C curl",
      "Lengths: 12mm – 20mm",
      "Full, bold lash finish",
    ],
  },
  {
    id: "thick-volume-book",
    name: "Thick Volume Eyelash Clusters Book",
    category: "Cluster Lash Sets",
    price: 110,
    description:
      "This vibrant, multi-colored book-style set features rows of dense, textured individual clusters designed for maximum fullness and drama. Perfect for a bold, thick lash map with stunning multi-dimensional finish.",
    image: img13,
    details: [
      "Dense, textured individual clusters",
      "Multi-colored book-style set",
      "Maximum fullness and drama",
      "Multi-dimensional finish",
    ],
  },
  {
    id: "mixed-style-kit",
    name: "Mixed Style DIY Eyelash Extension Kit",
    category: "DIY Kits",
    price: 95,
    description:
      "This ultimate pink kit includes an all-in-one tray featuring bottom lashes (6mm–7mm), slim & natural clusters, semi-thick clusters, and thick volume clusters (10mm–16mm). Includes pink tweezers and bond & seal wand.",
    image: img14,
    details: [
      "Bottom lashes + multiple cluster types",
      "Lengths: 6mm – 16mm",
      "Pink applicator tweezers included",
      "Dual-ended bond & seal wand",
    ],
  },
  {
    id: "sara-oliver-tray",
    name: "Sara & Oliver DIY Eyelash Tray",
    category: "Cluster Lash Sets",
    price: 50,
    description:
      "This large individual cluster set features clean, lightweight, and finely textured wisps split across two full sections. Mixed lengths from 9mm up to 15mm for a highly precise, natural, customized look.",
    image: img15,
    details: [
      "Clean, lightweight wispy clusters",
      "Two full sections",
      "Lengths: 9mm – 15mm",
      "Perfect for natural, precise lash maps",
    ],
  },
  {
    id: "starter-kit",
    name: "DIY Eyelash Extension Starter Kit",
    category: "DIY Kits",
    price: 90,
    description:
      "This beautiful all-pink kit features a mixed tray of individual lash clusters transitioning from delicate wisps to fuller layered volume clusters. Includes pink tweezers and a dual-ended bond & seal wand.",
    image: img16,
    details: [
      "Wisps + layered volume clusters",
      "Pink applicator tweezers",
      "Dual-ended bond & seal wand",
      "Lengths: 10mm – 16mm",
    ],
  },
  {
    id: "book-style-set",
    name: "DIY Eyelash Extensions Book-Style Set",
    category: "Cluster Lash Sets",
    price: 110,
    description:
      "This massive book-style lash case features soft wisps on the left and dense, fluffy volume clusters on the right. Mixed lengths from 8mm to 16mm with a stable, lasting curl.",
    image: img17,
    details: [
      "Soft wisps + dense volume clusters",
      "Lengths: 8mm – 16mm",
      "Stable, lasting curl",
      "Massive book-style case",
    ],
  },
  {
    id: "anjieer-kit",
    name: "Anjieer DIY Lash Extension Kit",
    category: "DIY Kits",
    price: 90,
    description:
      "This complete mix-and-match kit features a blend of 50D and 60D individual clusters. Fully equipped with black application tweezers, a specialized lash remover, and a dual-ended bond & seal wand. Lengths: 10mm–14mm.",
    image: img18,
    details: [
      "50D and 60D individual clusters",
      "Black application tweezers",
      "Lash remover included",
      "Dual-ended bond & seal wand",
    ],
  },
  {
    id: "pink-glue-rings",
    name: "Pink Eyelash Glue Rings Pack",
    category: "Accessories",
    price: 25,
    description:
      "This essential lash accessory pack features a collection of vibrant pink glue rings designed to streamline your application process and keep your workspace clean.",
    image: img19,
    details: [
      "Vibrant pink design",
      "Streamlines application process",
      "Pack of multiple rings",
      "Essential lash accessory",
    ],
  },
  {
    id: "lvl-cat-eye-kit",
    name: "LVL Cat Eye Cluster Lash Extension Kit",
    category: "DIY Kits",
    price: 95,
    description:
      "This ultimate all-in-one lash kit features 100% mink eye lash extension clusters crafted specifically for a stunning cat-eye look. Includes layered individual clusters with a dramatic DD curve.",
    image: img20,
    details: [
      "100% mink extension clusters",
      "Designed for cat-eye effect",
      "Dramatic DD curve",
      "Layered individual clusters",
    ],
  },
  {
    id: "pro-mega-book",
    name: "DIY Eyelash Extensions Pro Mega-Book",
    category: "Cluster Lash Sets",
    price: 100,
    description:
      "This ultimate book-style lash case features a multi-dimensional collection of premium advanced fibers: 30Pro, 40Pro, 50Pro, 60Pro, 80Pro, and 100Pro clusters. Build anything from soft wispy to high-volume dramatic looks.",
    image: img21,
    details: [
      "30Pro to 100Pro density range",
      "Premium advanced lash fibers",
      "Organized by density across both panels",
      "Soft wispy to high-volume options",
    ],
  },
];

export const IMAGES = {
  logo: logoImage,
  aboutFounders: aboutFoundersImage,
  bestsellerBanner: bestsellerBannerImage,
};
