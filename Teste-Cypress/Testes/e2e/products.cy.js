function uniqueName(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

const ROW_TIMEOUT = 15000;

function openProductsPage() {
  cy.visit("/");
  cy.get('[data-testid="menu-products"]').click();
  cy.get('[data-testid="products-page-content"]').should("be.visible");
}

function fillProductForm({ name, price, category }) {
  cy.get('[data-testid="product-name-input"]').clear().type(name);
  cy.get('[data-testid="product-price-input"]').clear().type(String(price));
  cy.get('[data-testid="product-category-input"]').clear().type(category);
}

describe("Fluxo essencial de produtos", () => {
  it("CRUD essencial: cria, edita e exclui", () => {
    const productName = uniqueName("Headset-Test");
    const updatedName = `${productName}-Atualizado`;

    openProductsPage();

    cy.get('[data-testid="create-product-button"]').click();
    fillProductForm({
      name: productName,
      price: 29.9,
      category: "Categoria Teste",
    });
    cy.get('[data-testid="save-product-button"]').click();

    cy.contains(".feedback.success", "Produto criado com sucesso.", {
      timeout: ROW_TIMEOUT,
    }).should("be.visible");

    cy.contains('[data-testid="product-row"]', productName, {
      timeout: ROW_TIMEOUT,
    }).within(() => {
      cy.get('[data-testid="edit-product-button"]').click();
    });

    fillProductForm({
      name: updatedName,
      price: 35,
      category: "Categoria Teste",
    });
    cy.get('[data-testid="save-product-button"]').click();

    cy.contains(".feedback.success", "Produto atualizado com sucesso.", {
      timeout: ROW_TIMEOUT,
    }).should("be.visible");

    cy.on("window:confirm", () => true);
    cy.contains('[data-testid="product-row"]', updatedName, {
      timeout: ROW_TIMEOUT,
    }).within(() => {
      cy.get('[data-testid="delete-product-button"]').click();
    });

    cy.contains('[data-testid="product-row"]', updatedName, {
      timeout: ROW_TIMEOUT,
    }).should("not.exist");
  });

  it("Navegacao essencial entre Produtos e Sobre", () => {
    cy.visit("/");

    cy.get('[data-testid="menu-about"]').click();
    cy.get('[data-testid="about-page-content"]').should("be.visible");

    cy.get('[data-testid="menu-products"]').click();
    cy.get('[data-testid="products-page-content"]').should("be.visible");
  });
});
