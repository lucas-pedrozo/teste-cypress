import type { AppPage } from "../types/navigation";

interface MenuProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
}

export function Menu({ activePage, onNavigate }: MenuProps) {
  return (
    <nav aria-label="Menu principal" className="top-menu">
      <button
        type="button"
        data-testid="menu-products"
        className={
          activePage === "products" ? "menu-item is-active" : "menu-item"
        }
        onClick={() => onNavigate("products")}
      >
        Produtos
      </button>
      <button
        type="button"
        data-testid="menu-about"
        className={activePage === "about" ? "menu-item is-active" : "menu-item"}
        onClick={() => onNavigate("about")}
      >
        Sobre
      </button>
    </nav>
  );
}
