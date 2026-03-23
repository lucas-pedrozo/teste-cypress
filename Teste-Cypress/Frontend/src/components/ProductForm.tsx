import { type FormEvent, useMemo, useState } from "react";
import type { Product, ProductInput } from "../types/product";

const NAME_PLACEHOLDER = "Ex: Mouse Gamer RGB";
const PRICE_PLACEHOLDER = "Ex: 129.90";
const CATEGORY_PLACEHOLDER = "Ex: Perifericos";

interface ProductFormProps {
  mode: "create" | "edit";
  product?: Product;
  isSubmitting: boolean;
  onCancel: () => void;
  onSave: (payload: ProductInput) => Promise<void>;
}

interface FormValues {
  name: string;
  price: string;
  category: string;
}

function getInitialValues(product?: Product): FormValues {
  if (!product) {
    return {
      name: "",
      price: "",
      category: "",
    };
  }

  return {
    name: product.name,
    price: String(product.price),
    category: product.category,
  };
}

export function ProductForm({
  mode,
  product,
  isSubmitting,
  onCancel,
  onSave,
}: ProductFormProps) {
  const [values, setValues] = useState<FormValues>(getInitialValues(product));
  const [error, setError] = useState("");

  const title = useMemo(() => {
    return mode === "create" ? "Criar produto" : "Editar produto";
  }, [mode]);

  function handleChange(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedPrice = Number(values.price);

    if (
      !values.name.trim() ||
      !values.category.trim() ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice < 0
    ) {
      setError("Preencha nome, categoria e um preco valido (>= 0).");
      return;
    }

    setError("");

    await onSave({
      name: values.name.trim(),
      price: parsedPrice,
      category: values.category.trim(),
    });
  }

  return (
    <section className="panel">
      <h2>{title}</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label htmlFor="name-input">Nome do produto</label>
        <input
          id="name-input"
          data-testid="product-name-input"
          type="text"
          value={values.name}
          onChange={(event) => handleChange("name", event.target.value)}
          placeholder={NAME_PLACEHOLDER}
          required
        />

        <label htmlFor="price-input">Preco</label>
        <input
          id="price-input"
          data-testid="product-price-input"
          type="number"
          min="0"
          step="0.01"
          value={values.price}
          onChange={(event) => handleChange("price", event.target.value)}
          placeholder={PRICE_PLACEHOLDER}
          required
        />

        <label htmlFor="category-input">Categoria</label>
        <input
          id="category-input"
          data-testid="product-category-input"
          type="text"
          value={values.category}
          onChange={(event) => handleChange("category", event.target.value)}
          placeholder={CATEGORY_PLACEHOLDER}
          required
        />

        {error ? <p className="feedback error">{error}</p> : null}

        <div className="actions">
          <button
            type="submit"
            data-testid="save-product-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Salvando..." : "Salvar"}
          </button>
          <button
            type="button"
            data-testid="cancel-product-button"
            className="ghost"
            onClick={onCancel}
          >
            Cancelar
          </button>
        </div>
      </form>
    </section>
  );
}
