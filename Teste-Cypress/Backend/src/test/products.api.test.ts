import { promises as fs } from "fs";
import path from "path";
import request from "supertest";
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test,
} from "@jest/globals";
import app from "../App";

const productsFilePath = path.resolve(
  __dirname,
  "..",
  "storage",
  "products.json",
);

const seededProducts = [
  {
    id: 1,
    name: "Teclado",
    price: 350,
    category: "Perifericos",
    createdAt: "2026-03-10T23:36:33.971Z",
  },
  {
    id: 2,
    name: "Mouse",
    price: 250.5,
    category: "Perifericos",
    createdAt: "2026-03-10T23:45:13.497Z",
  },
];

let originalProductsContent = "";

beforeAll(async () => {
  originalProductsContent = await fs.readFile(productsFilePath, "utf-8");
});

beforeEach(async () => {
  await fs.writeFile(productsFilePath, JSON.stringify(seededProducts, null, 2));
});

afterAll(async () => {
  await fs.writeFile(productsFilePath, originalProductsContent);
});

describe("Products API", () => {
  test("GET /health deve retornar status ok", async () => {
    const response = await request(app).get("/health").expect(200);
    expect(response.body).toEqual({ status: "ok" });
  });

  test("GET /products deve listar produtos", async () => {
    const response = await request(app).get("/products").expect(200);
    expect(response.body).toHaveLength(2);
  });

  test("GET /products/:id deve validar id invalido", async () => {
    const response = await request(app).get("/products/abc").expect(400);
    expect(response.body).toEqual({ message: "Parametro id invalido." });
  });

  test("POST /products deve criar produto com sucesso", async () => {
    const response = await request(app)
      .post("/products")
      .send({ name: "Headset", price: 499.9, category: "Audio" })
      .expect(201);

    expect(response.body.id).toBe(3);
    expect(response.body.name).toBe("Headset");
  });

  test("POST /products deve validar campos obrigatorios", async () => {
    await request(app)
      .post("/products")
      .send({ name: "", price: -1, category: "" })
      .expect(400);
  });
});
