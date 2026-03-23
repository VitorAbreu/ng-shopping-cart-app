export interface Product {
  id: number;
  name: string;
  price: number;
  type?: string;
  description?: string;
  imgUrl?: string;
}

export type NewProduct = Omit<Product, 'id'>;
