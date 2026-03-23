export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  createdAt?: string;
}

export interface ProductInput {
  name: string;
  price: number;
  category: string;
}
