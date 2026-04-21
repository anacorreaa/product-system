/* eslint-disable no-undef */
/// <reference types="vitest/globals" />
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import productsReducer, {
  updateField,
  addProduct,
  clearForm,
} from "../store/productsSlice";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";

function makeStore() {
  return configureStore({ reducer: { products: productsReducer } });
}

function renderWithStore(ui, store) {
  return render(<Provider store={store}>{ui}</Provider>);
}

test("renderiza o formulário corretamente", () => {
  const store = makeStore();
  renderWithStore(<ProductForm />, store);
  expect(screen.getByPlaceholderText("Nome")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Categoria")).toBeInTheDocument();
  expect(screen.getByText("Adicionar")).toBeInTheDocument();
  expect(screen.getByText("Limpar")).toBeInTheDocument();
});

test("exibe mensagem quando lista vazia", () => {
  const store = makeStore();
  renderWithStore(<ProductTable />, store);
  expect(screen.getByText("Nenhum produto cadastrado.")).toBeInTheDocument();
});

test("adiciona produto e exibe na tabela", () => {
  const store = makeStore();
  renderWithStore(
    <>
      <ProductForm />
      <ProductTable />
    </>,
    store,
  );
  fireEvent.change(screen.getByPlaceholderText("Nome"), {
    target: { value: "Produto Teste" },
  });
  fireEvent.change(screen.getByPlaceholderText("Categoria"), {
    target: { value: "Eletrônicos" },
  });
  fireEvent.click(screen.getByText("Adicionar"));
  expect(screen.getByText("Produto Teste")).toBeInTheDocument();
  expect(screen.getByText("Eletrônicos")).toBeInTheDocument();
});

test("limpa o formulário ao clicar em Limpar", () => {
  const store = makeStore();
  renderWithStore(<ProductForm />, store);
  fireEvent.change(screen.getByPlaceholderText("Nome"), {
    target: { value: "Teste" },
  });
  fireEvent.click(screen.getByText("Limpar"));
  expect(screen.getByPlaceholderText("Nome").value).toBe("");
});

test("Redux: updateField altera o estado", () => {
  const store = makeStore();
  store.dispatch(updateField({ field: "nome", value: "Produto Redux" }));
  expect(store.getState().products.form.nome).toBe("Produto Redux");
});

test("Redux: addProduct adiciona à lista e limpa form", () => {
  const store = makeStore();
  store.dispatch(updateField({ field: "nome", value: "Produto X" }));
  store.dispatch(addProduct());
  expect(store.getState().products.list).toHaveLength(1);
  expect(store.getState().products.form.nome).toBe("");
});

test("Redux: clearForm zera todos os campos", () => {
  const store = makeStore();
  store.dispatch(updateField({ field: "nome", value: "Qualquer" }));
  store.dispatch(clearForm());
  expect(store.getState().products.form.nome).toBe("");
});
