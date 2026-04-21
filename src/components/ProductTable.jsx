/* eslint-disable no-undef */
import React, { useRef, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { startEdit, deleteProduct } from "../store/productsSlice";
import styles from "./ProductTable.module.css";

const headers = [
  "ID",
  "Nome",
  "Categoria",
  "Unidade",
  "Peso",
  "Dimensões",
  "Volume",
  "Recipiente",
  "Preço",
  "Ações",
];

function formatPreco(value) {
  const num = parseFloat(String(value).replace(",", "."));
  if (isNaN(num)) return "—";
  return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatField(value) {
  if (value === "" || value === null || value === undefined) return "—";
  return value;
}

export default function ProductTable({ tableRef }) {
  const dispatch = useDispatch();
  const list = useSelector((state) => state.products.list);
  const prevLengthRef = useRef(list.length);
  const [newId, setNewId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    if (list.length > prevLengthRef.current) {
      const last = list[list.length - 1];
      const t = setTimeout(() => setNewId(last.id), 0);
      const clear = setTimeout(() => setNewId(null), 1200);
      prevLengthRef.current = list.length;
      return () => {
        clearTimeout(t);
        clearTimeout(clear);
      };
    }
    prevLengthRef.current = list.length;
  }, [list]);

  function handleDelete(id) {
    setDeletingId(id);
    setTimeout(() => {
      dispatch(deleteProduct(id));
      setDeletingId(null);
    }, 400);
  }

  function handleEdit(id) {
    dispatch(startEdit(id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (list.length === 0) {
    return (
      <div className={styles.emptyWrapper}>
        <span className={styles.emptyIcon}>📦</span>
        <p className={styles.empty}>Nenhum produto cadastrado.</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper} ref={tableRef}>
      <h2 className={styles.title}>Produtos Cadastrados</h2>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((p, i) => (
              <tr
                key={p.id}
                className={[
                  i % 2 === 0 ? styles.rowEven : styles.rowOdd,
                  p.id === newId ? styles.rowNew : "",
                  p.id === deletingId ? styles.rowDeleting : "",
                ].join(" ")}
              >
                <td>{p.id}</td>
                <td>{formatField(p.nome)}</td>
                <td>{formatField(p.categoria)}</td>
                <td>{formatField(p.unidade)}</td>
                <td>{formatField(p.peso)}</td>
                <td>{formatField(p.dimensoes)}</td>
                <td>{formatField(p.volume)}</td>
                <td>{formatField(p.tipoRecipiente)}</td>
                <td>{formatPreco(p.precoUnitario)}</td>
                <td>
                  <div className={styles.actionButtons}>
                    <button
                      className={styles.btnEdit}
                      onClick={() => handleEdit(p.id)}
                    >
                      Editar
                    </button>
                    <button
                      className={styles.btnDelete}
                      onClick={() => handleDelete(p.id)}
                    >
                      Excluir
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
