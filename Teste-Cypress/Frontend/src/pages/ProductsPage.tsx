import { ProductForm } from "../components/ProductForm";
import { ProductList } from "../components/ProductList";
import { useProductsCrud } from "../hooks/useProductsCrud";

export function ProductsPage() {
  const {
    products,
    isLoading,
    isSaving,
    formMode,
    selectedProduct,
    feedbackMessage,
    errorMessage,
    isFormVisible,
    openCreateForm,
    openEditForm,
    cancelForm,
    saveProduct,
    removeProduct,
  } = useProductsCrud();

  return (
    <div className="products-page" data-testid="products-page-content">
      {feedbackMessage ? (
        <p className="feedback success">{feedbackMessage}</p>
      ) : null}
      {errorMessage ? <p className="feedback error">{errorMessage}</p> : null}

      {isLoading ? <p className="panel">Carregando produtos...</p> : null}

      {!isLoading && formMode === "list" ? (
        <ProductList
          products={products}
          onCreate={openCreateForm}
          onEdit={openEditForm}
          onDelete={removeProduct}
        />
      ) : null}

      {!isLoading && isFormVisible ? (
        <ProductForm
          key={
            formMode === "edit"
              ? `edit-${selectedProduct?.id ?? "unknown"}`
              : "create"
          }
          mode={formMode === "create" ? "create" : "edit"}
          product={selectedProduct}
          isSubmitting={isSaving}
          onCancel={cancelForm}
          onSave={saveProduct}
        />
      ) : null}
    </div>
  );
}
