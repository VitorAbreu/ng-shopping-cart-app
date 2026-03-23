import { Product } from './product.interface';

export interface CartItem {
  id?: number;
  amount: number;
  product: Product;
  subtotal: number;
}
