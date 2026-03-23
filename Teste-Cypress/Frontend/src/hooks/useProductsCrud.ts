import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createProduct,
  deleteProduct,
  listProducts,
  updateProduct,
} from "../services/productService";
import type { Product, ProductInput } from "../types/product";

export type ProductFormMode = "list" | "create" | "edit";

interface UseProductsCrudResult {
  products: Product[];
  isLoading: boolean;
  isSaving: boolean;
  formMode: ProductFormMode;
  selectedProduct?: Product;
  feedbackMessage: string;
  errorMessage: string;
  isFormVisible: boolean;
  openCreateForm: () => void;
  openEditForm: (product: Product) => void;
  cancelForm: () => void;
  saveProduct: (payload: ProductInput) => Promise<void>;
  removeProduct: (product: Product) => Promise<void>;
}

function toErrorMessage(error: unknown, fallbackMessage: string): string {
  return error instanceof Error ? error.message : fallbackMessage;
}

export function useProductsCrud(): UseProductsCrudResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formMode, setFormMode] = useState<ProductFormMode>("list");
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>();
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => a.id - b.id);
  }, [products]);

  const clearMessages = useCallback(() => {
    setFeedbackMessage("");
    setErrorMessage("");
  }, []);

  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await listProducts();
      setProducts(response);
    } catch (requestError) {
      setErrorMessage(
        toErrorMessage(requestError, "Falha ao carregar produtos."),
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  const openCreateForm = useCallback(() => {
    setSelectedProduct(undefined);
    setFormMode("create");
    clearMessages();
  }, [clearMessages]);

  const openEditForm = useCallback(
    (product: Product) => {
      setSelectedProduct(product);
      setFormMode("edit");
      clearMessages();
    },
    [clearMessages],
  );

  const cancelForm = useCallback(() => {
    setFormMode("list");
    setSelectedProduct(undefined);
    setErrorMessage("");
  }, []);

  const saveProduct = useCallback(
    async (payload: ProductInput) => {
      setIsSaving(true);
      setErrorMessage("");

      try {
        if (formMode === "create") {
          const createdProduct = await createProduct(payload);
          setProducts((current) => [...current, createdProduct]);
          setFeedbackMessage("Produto criado com sucesso.");
        }

        if (formMode === "edit" && selectedProduct) {
          const updatedProduct = await updateProduct(
            selectedProduct.id,
            payload,
          );
          setProducts((current) =>
            current.map((item) =>
              item.id === updatedProduct.id ? updatedProduct : item,
            ),
          );
          setFeedbackMessage("Produto atualizado com sucesso.");
        }

        setFormMode("list");
        setSelectedProduct(undefined);
      } catch (requestError) {
        const fallbackMessage =
          formMode === "create"
            ? "Falha ao criar produto."
            : "Falha ao atualizar produto.";

        setErrorMessage(toErrorMessage(requestError, fallbackMessage));
      } finally {
        setIsSaving(false);
      }
    },
    [formMode, selectedProduct],
  );

  const removeProduct = useCallback(async (product: Product) => {
    const shouldDelete = window.confirm(
      `Deseja excluir o produto "${product.name}"?`,
    );

    if (!shouldDelete) {
      return;
    }

    setErrorMessage("");

    try {
      await deleteProduct(product.id);
      setProducts((current) =>
        current.filter((item) => item.id !== product.id),
      );
      setFeedbackMessage("Produto excluido com sucesso.");
    } catch (requestError) {
      setErrorMessage(
        toErrorMessage(requestError, "Falha ao excluir produto."),
      );
    }
  }, []);

  return {
    products: sortedProducts,
    isLoading,
    isSaving,
    formMode,
    selectedProduct,
    feedbackMessage,
    errorMessage,
    isFormVisible: formMode === "create" || formMode === "edit",
    openCreateForm,
    openEditForm,
    cancelForm,
    saveProduct,
    removeProduct,
  };
}
