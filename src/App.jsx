import React, { useRef } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import "./App.css";

export default function App() {
  const tableRef = useRef(null);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Cadastro de Produtos</h1>
      </header>
      <main className="app-main">
        <ProductForm tableRef={tableRef} />
        <ProductTable tableRef={tableRef} />
      </main>
    </div>
  );
}
