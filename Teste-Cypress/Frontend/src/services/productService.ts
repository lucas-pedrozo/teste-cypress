import type { Product, ProductInput } from "../types/product";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";
const PRODUCTS_ENDPOINT = `${API_BASE_URL}/products`;

interface ApiErrorPayload {
  message?: string;
}

async function getErrorMessage(response: Response): Promise<string> {
  try {
    const payload = (await response.json()) as ApiErrorPayload;

    if (payload?.message) {
      return payload.message;
    }
  } catch {
    // Fall back to a generic message when body is not JSON.
  }

  return `Erro na requisicao (${response.status}).`;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init);

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export async function listProducts(): Promise<Product[]> {
  return request<Product[]>(PRODUCTS_ENDPOINT);
}

export async function createProduct(payload: ProductInput): Promise<Product> {
  return request<Product>(PRODUCTS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export async function updateProduct(
  id: number,
  payload: ProductInput,
): Promise<Product> {
  return request<Product>(`${PRODUCTS_ENDPOINT}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export async function deleteProduct(id: number): Promise<void> {
  await request<void>(`${PRODUCTS_ENDPOINT}/${id}`, {
    method: "DELETE",
  });
}
