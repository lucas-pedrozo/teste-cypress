import { Request, Response } from "express";
import {
  createProduct,
  deleteProduct,
  getProductById,
  listProducts,
  updateProduct,
} from "../models/productModel";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidPrice(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function getRouteId(req: Request): number | undefined {
  const id = req.params.id;

  if (typeof id !== "string" || id.trim().length === 0) {
    return undefined;
  }

  const parsed = Number(id);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

export async function getProducts(_req: Request, res: Response): Promise<void> {
  const products = await listProducts();
  res.status(200).json(products);
}

export async function getProduct(req: Request, res: Response): Promise<void> {
  const id = getRouteId(req);
  if (!id) {
    res.status(400).json({ message: "Parametro id invalido." });
    return;
  }

  const product = await getProductById(id);

  if (!product) {
    res.status(404).json({ message: "Produto nao encontrado." });
    return;
  }

  res.status(200).json(product);
}

export async function postProduct(req: Request, res: Response): Promise<void> {
  const { name, price, category } = req.body as {
    name?: unknown;
    price?: unknown;
    category?: unknown;
  };

  if (
    !isNonEmptyString(name) ||
    !isValidPrice(price) ||
    !isNonEmptyString(category)
  ) {
    res.status(400).json({
      message:
        "Campos obrigatorios: name (texto), price (numero >= 0), category (texto).",
    });
    return;
  }

  const product = await createProduct({
    name: name.trim(),
    price,
    category: category.trim(),
  });

  res.status(201).json(product);
}

export async function putProduct(req: Request, res: Response): Promise<void> {
  const id = getRouteId(req);
  if (!id) {
    res.status(400).json({ message: "Parametro id invalido." });
    return;
  }

  const { name, price, category } = req.body as {
    name?: unknown;
    price?: unknown;
    category?: unknown;
  };

  if (name !== undefined && !isNonEmptyString(name)) {
    res.status(400).json({ message: "Campo name invalido." });
    return;
  }

  if (price !== undefined && !isValidPrice(price)) {
    res.status(400).json({ message: "Campo price invalido." });
    return;
  }

  if (category !== undefined && !isNonEmptyString(category)) {
    res.status(400).json({ message: "Campo category invalido." });
    return;
  }

  const updated = await updateProduct(id, {
    name: typeof name === "string" ? name.trim() : undefined,
    price: typeof price === "number" ? price : undefined,
    category: typeof category === "string" ? category.trim() : undefined,
  });

  if (!updated) {
    res.status(404).json({ message: "Produto nao encontrado." });
    return;
  }

  res.status(200).json(updated);
}

export async function removeProduct(
  req: Request,
  res: Response,
): Promise<void> {
  const id = getRouteId(req);
  if (!id) {
    res.status(400).json({ message: "Parametro id invalido." });
    return;
  }

  const removed = await deleteProduct(id);

  if (!removed) {
    res.status(404).json({ message: "Produto nao encontrado." });
    return;
  }

  res.status(204).send();
}
