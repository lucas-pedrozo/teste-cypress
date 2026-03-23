"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const productController_1 = require("./controllers/productController");
const app = (0, express_1.default)();
const port = Number(process.env.PORT) || 3000;
app.use(express_1.default.json());
app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
});
app.get("/products", productController_1.getProducts);
app.get("/products/:id", productController_1.getProduct);
app.post("/products", productController_1.postProduct);
app.put("/products/:id", productController_1.putProduct);
app.delete("/products/:id", productController_1.removeProduct);
app.listen(port, () => {
    console.log(`API mock rodando na porta ${port}`);
});
//# sourceMappingURL=App.js.map