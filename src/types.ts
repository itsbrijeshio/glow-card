export type Category = "skincare" | "makeup" | "haircare" | "fragrance" | "lipcare" | "combos";

export interface Variant {
  type: "volume" | "shade";
  options: { label: string; price: number }[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  skinType: string[];
  skinConcern: string[];
  price: number;
  originalPrice: number;
  discount: number;
  variants?: Variant;
  images: string[];
  rating: number;
  reviewCount: number;
  reorderCount: number;
  stock: number;
  keyIngredients: string[];
  howToUse: string[];
  subscriptionEligible: boolean;
  subscriptionDiscount: number;
  isBestseller: boolean;
  isHighReorder: boolean;
  tags: string[];
}

export interface Combo {
  id: string;
  name: string;
  description: string;
  category: "skincare" | "makeup" | "haircare" | "gift";
  productIds: string[];
  comboPrice: number;
  image: string;
  isActive: boolean;
}

export interface CartItem {
  id: string; // unique cart entry id
  productId?: string;
  comboId?: string;
  quantity: number;
  isSubscription: boolean;
  subscriptionFrequency?: number; // days
  variantLabel?: string;
  price: number;
}
