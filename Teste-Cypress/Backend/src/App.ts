import express from "express";
import {
  getProduct,
  getProducts,
  postProduct,
  putProduct,
  removeProduct,
} from "./controllers/productController";

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/products", getProducts);
app.get("/products/:id", getProduct);
app.post("/products", postProduct);
app.put("/products/:id", putProduct);
app.delete("/products/:id", removeProduct);

if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => {
    console.log(`API mock rodando na porta ${port}`);
  });
}

export default app;
