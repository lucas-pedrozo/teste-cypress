"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listProducts = listProducts;
exports.getProductById = getProductById;
exports.createProduct = createProduct;
exports.updateProduct = updateProduct;
exports.deleteProduct = deleteProduct;
const path_1 = __importDefault(require("path"));
const jsonFileStore_1 = require("./jsonFileStore");
const productsFilePath = path_1.default.resolve(__dirname, "..", "..", "src", "storage", "products.json");
const productStore = new jsonFileStore_1.JsonFileStore(productsFilePath);
async function listProducts() {
    return productStore.readAll();
}
function getNextProductId(products) {
    const maxId = products.reduce((max, product) => {
        const currentId = Number(product.id);
        return Number.isInteger(currentId) && currentId > max ? currentId : max;
    }, 0);
    return maxId + 1;
}
async function getProductById(id) {
    const products = await productStore.readAll();
    return products.find((product) => product.id === id);
}
async function createProduct(payload) {
    const products = await productStore.readAll();
    const newProduct = {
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
async function updateProduct(id, payload) {
    const products = await productStore.readAll();
    const index = products.findIndex((product) => product.id === id);
    if (index === -1) {
        return undefined;
    }
    const current = products[index];
    const updated = {
        ...current,
        name: payload.name ?? current.name,
        price: payload.price ?? current.price,
        category: payload.category ?? current.category,
    };
    products[index] = updated;
    await productStore.writeAll(products);
    return updated;
}
async function deleteProduct(id) {
    const products = await productStore.readAll();
    const filtered = products.filter((product) => product.id !== id);
    if (filtered.length === products.length) {
        return false;
    }
    await productStore.writeAll(filtered);
    return true;
}
//# sourceMappingURL=productModel.js.map