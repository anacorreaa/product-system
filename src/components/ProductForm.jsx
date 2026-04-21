/* eslint-disable no-undef */
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateField,
  addProduct,
  updateProduct,
  clearForm,
} from "../store/productsSlice";
import styles from "./ProductForm.module.css";

const fields = [
  { name: "nome", label: "Nome", type: "text", required: true },
  { name: "categoria", label: "Categoria", type: "text" },
  { name: "unidade", label: "Unidade", type: "text" },
  { name: "peso", label: "Peso (kg)", type: "number" },
  { name: "dimensoes", label: "Dimensões (cm)", type: "text" },
  { name: "volume", label: "Volume (L)", type: "number" },
  { name: "tipoRecipiente", label: "Tipo de Recipiente", type: "text" },
  {
    name: "precoUnitario",
    label: "Preço Unitário (R$)",
    type: "text",
    required: true,
  },
];

export default function ProductForm({ tableRef }) {
  const dispatch = useDispatch();
  const form = useSelector((state) => state.products.form);
  const editingId = useSelector((state) => state.products.editingId);
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  function handleChange(e) {
    dispatch(updateField({ field: e.target.name, value: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nome.trim() || !String(form.precoUnitario).trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    if (editingId) {
      dispatch(updateProduct());
    } else {
      dispatch(addProduct());
      if (tableRef?.current) {
        setTimeout(
          () => tableRef.current.scrollIntoView({ behavior: "smooth" }),
          100,
        );
      }
    }
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  }

  function handleClear() {
    dispatch(clearForm());
  }

  return (
    <form
      className={`${styles.form} ${shake ? styles.shake : ""} ${editingId ? styles.editing : ""}`}
      onSubmit={handleSubmit}
    >
      <h2 className={styles.title}>
        {editingId ? `Editando produto ${editingId}` : "Novo Produto"}
      </h2>

      {success && (
        <div className={styles.successBanner}>
          ✓{" "}
          {editingId
            ? "Produto atualizado!"
            : "Produto adicionado com sucesso!"}
        </div>
      )}

      <div className={styles.grid}>
        {fields.map(({ name, label, type, required }) => (
          <div className={styles.field} key={name}>
            <label htmlFor={name}>
              {label}
              {required && <span className={styles.required}>*</span>}
            </label>
            <input
              id={name}
              name={name}
              type={type}
              value={form[name]}
              onChange={handleChange}
              placeholder={label}
              min={type === "number" ? "0" : undefined}
            />
          </div>
        ))}
      </div>

      <div className={styles.actions}>
        <button
          type="submit"
          className={`${styles.btnAdd} ${editingId ? styles.btnSave : ""}`}
        >
          {editingId ? "Salvar" : "Adicionar"}
        </button>
        <button type="button" className={styles.btnClear} onClick={handleClear}>
          {editingId ? "Cancelar" : "Limpar"}
        </button>
      </div>
    </form>
  );
}
