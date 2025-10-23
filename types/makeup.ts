export interface MakeupProduct {
  id: string;
  name: string;
  brand: string;
  category: 'foundation' | 'lipstick' | 'eyeshadow' | 'mascara' | 'blush' | 'concealer' | 'powder';
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  colors?: string[];
  inStock: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
}

export interface CartItem {
  product: MakeupProduct;
  quantity: number;
  selectedColor?: string;
}

export interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addToCart: (product: MakeupProduct, quantity?: number, selectedColor?: string) => void;
  removeFromCart: (productId: string, selectedColor?: string) => void;
  updateQuantity: (productId: string, quantity: number, selectedColor?: string) => void;
  clearCart: () => void;
}
