import { createSlice } from "@reduxjs/toolkit";

const emptyForm = {
  nome: "",
  categoria: "",
  unidade: "",
  peso: "",
  dimensoes: "",
  volume: "",
  tipoRecipiente: "",
  precoUnitario: "",
};

function loadList() {
  try {
    const data = localStorage.getItem("products");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveList(list) {
  localStorage.setItem("products", JSON.stringify(list));
}

function nextId(list) {
  if (list.length === 0) return "P001";
  const nums = list.map((p) => parseInt(p.id.replace("P", ""), 10));
  const max = Math.max(...nums);
  return `P${String(max + 1).padStart(3, "0")}`;
}

function parsePreco(value) {
  if (value === "" || value === null || value === undefined) return "";
  return parseFloat(String(value).replace(",", ".")) || "";
}

const productsSlice = createSlice({
  name: "products",
  initialState: {
    form: { ...emptyForm },
    editingId: null,
    list: loadList(),
  },
  reducers: {
    updateField(state, action) {
      const { field, value } = action.payload;
      state.form[field] = value;
    },
    addProduct(state) {
      const newProduct = {
        id: nextId(state.list),
        ...state.form,
        precoUnitario: parsePreco(state.form.precoUnitario),
      };
      state.list.push(newProduct);
      saveList(state.list);
      state.form = { ...emptyForm };
    },
    startEdit(state, action) {
      const product = state.list.find((p) => p.id === action.payload);
      if (!product) return;
      state.editingId = product.id;
      state.form = {
        nome: product.nome,
        categoria: product.categoria,
        unidade: product.unidade,
        peso: product.peso,
        dimensoes: product.dimensoes,
        volume: product.volume,
        tipoRecipiente: product.tipoRecipiente,
        precoUnitario: product.precoUnitario,
      };
    },
    updateProduct(state) {
      const index = state.list.findIndex((p) => p.id === state.editingId);
      if (index === -1) return;
      state.list[index] = {
        id: state.editingId,
        ...state.form,
        precoUnitario: parsePreco(state.form.precoUnitario),
      };
      saveList(state.list);
      state.form = { ...emptyForm };
      state.editingId = null;
    },
    deleteProduct(state, action) {
      state.list = state.list.filter((p) => p.id !== action.payload);
      saveList(state.list);
    },
    clearForm(state) {
      state.form = { ...emptyForm };
      state.editingId = null;
    },
  },
});

export const {
  updateField,
  addProduct,
  startEdit,
  updateProduct,
  deleteProduct,
  clearForm,
} = productsSlice.actions;
export default productsSlice.reducer;
