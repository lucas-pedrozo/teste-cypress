"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProducts = getProducts;
exports.getProduct = getProduct;
exports.postProduct = postProduct;
exports.putProduct = putProduct;
exports.removeProduct = removeProduct;
const productModel_1 = require("../models/productModel");
function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
}
function isValidPrice(value) {
    return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function getRouteId(req) {
    const id = req.params.id;
    if (typeof id !== "string" || id.trim().length === 0) {
        return undefined;
    }
    const parsed = Number(id);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}
async function getProducts(_req, res) {
    const products = await (0, productModel_1.listProducts)();
    res.status(200).json(products);
}
async function getProduct(req, res) {
    const id = getRouteId(req);
    if (!id) {
        res.status(400).json({ message: "Parametro id invalido." });
        return;
    }
    const product = await (0, productModel_1.getProductById)(id);
    if (!product) {
        res.status(404).json({ message: "Produto nao encontrado." });
        return;
    }
    res.status(200).json(product);
}
async function postProduct(req, res) {
    const { name, price, category } = req.body;
    if (!isNonEmptyString(name) ||
        !isValidPrice(price) ||
        !isNonEmptyString(category)) {
        res.status(400).json({
            message: "Campos obrigatorios: name (texto), price (numero >= 0), category (texto).",
        });
        return;
    }
    const product = await (0, productModel_1.createProduct)({
        name: name.trim(),
        price,
        category: category.trim(),
    });
    res.status(201).json(product);
}
async function putProduct(req, res) {
    const id = getRouteId(req);
    if (!id) {
        res.status(400).json({ message: "Parametro id invalido." });
        return;
    }
    const { name, price, category } = req.body;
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
    const updated = await (0, productModel_1.updateProduct)(id, {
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
async function removeProduct(req, res) {
    const id = getRouteId(req);
    if (!id) {
        res.status(400).json({ message: "Parametro id invalido." });
        return;
    }
    const removed = await (0, productModel_1.deleteProduct)(id);
    if (!removed) {
        res.status(404).json({ message: "Produto nao encontrado." });
        return;
    }
    res.status(204).send();
}
//# sourceMappingURL=productController.js.map