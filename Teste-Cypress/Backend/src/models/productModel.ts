import path from "path";
import { JsonFileStore } from "./jsonFileStore";

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  createdAt: string;
}

const productsFilePath = path.resolve(
  __dirname,
  "..",
  "..",
  "src",
  "storage",
  "products.json",
);
const productStore = new JsonFileStore<Product>(productsFilePath);

export async function listProducts(): Promise<Product[]> {
  return productStore.readAll();
}

function getNextProductId(products: Product[]): number {
  const maxId = products.reduce((max, product) => {
    const currentId = Number(product.id);
    return Number.isInteger(currentId) && currentId > max ? currentId : max;
  }, 0);

  return maxId + 1;
}

export async function getProductById(id: number): Promise<Product | undefined> {
  const products = await productStore.readAll();
  return products.find((product) => product.id === id);
}

export async function createProduct(payload: {
  name: string;
  price: number;
  category: string;
}): Promise<Product> {
  const products = await productStore.readAll();

  const newProduct: Product = {
    id: getNextProductId(products),
    name: payload.name,
    price: payload.price,
    category: payload.category,
    createdAt: new Date().toISOString(),
  };

  products.push(newProduct);
  await productStore.writeAll(products);

  return newProduct;
}

export async function updateProduct(
  id: number,
  payload: { name?: string; price?: number; category?: string },
): Promise<Product | undefined> {
  const products = await productStore.readAll();
  const index = products.findIndex((product) => product.id === id);

  if (index === -1) {
    return undefined;
  }

  const current = products[index];
  const updated: Product = {
    ...current,
    name: payload.name ?? current.name,
    price: payload.price ?? current.price,
    category: payload.category ?? current.category,
  };

  products[index] = updated;
  await productStore.writeAll(products);

  return updated;
}

export async function deleteProduct(id: number): Promise<boolean> {
  const products = await productStore.readAll();
  const filtered = products.filter((product) => product.id !== id);

  if (filtered.length === products.length) {
    return false;
  }

  await productStore.writeAll(filtered);
  return true;
}
