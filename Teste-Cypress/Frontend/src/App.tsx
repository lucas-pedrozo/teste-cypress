import "./App.css";
import { useState } from "react";
import { Menu } from "./components/Menu";
import { AboutPage } from "./pages/AboutPage";
import { ProductsPage } from "./pages/ProductsPage";
import type { AppPage } from "./types/navigation";

function App() {
  const [activePage, setActivePage] = useState<AppPage>("products");

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Projeto Taynara</p>
          <h1>Gestao de Produtos</h1>
        </div>
        <Menu activePage={activePage} onNavigate={setActivePage} />
      </header>

      <main className="app-content">
        {activePage === "products" ? <ProductsPage /> : <AboutPage />}
      </main>
    </div>
  );
}

export default App;
