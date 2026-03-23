import type { Product } from "../types/product";
import { formatCurrencyBRL } from "../utils/formatters";

interface ProductListProps {
  products: Product[];
  onCreate: () => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => Promise<void>;
}

export function ProductList({
  products,
  onCreate,
  onEdit,
  onDelete,
}: ProductListProps) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Produtos</h2>
          <p>Gerencie os produtos cadastrados no backend.</p>
        </div>

        <button
          type="button"
          data-testid="create-product-button"
          onClick={onCreate}
        >
          Criar Produto
        </button>
      </div>

      {products.length === 0 ? (
        <p className="empty-state">
          Nenhum produto cadastrado. Clique em criar para comecar.
        </p>
      ) : (
        <div className="table-wrapper">
          <table data-testid="products-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Preco</th>
                <th>Categoria</th>
                <th>Acoes</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} data-testid="product-row">
                  <td>{product.name}</td>
                  <td>{formatCurrencyBRL(product.price)}</td>
                  <td>{product.category}</td>
                  <td className="row-actions">
                    <button
                      type="button"
                      data-testid="edit-product-button"
                      className="ghost"
                      onClick={() => onEdit(product)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      data-testid="delete-product-button"
                      className="danger"
                      onClick={() => void onDelete(product)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
