import { createSlice } from '@reduxjs/toolkit';
import {
  fallbackProductCategories,
  fallbackProductCatalog,
  fallbackProductTags,
} from '../../constants/productCatalog.js';

const initialState = {
  products: fallbackProductCatalog,
  selectedProduct: null,
  isLoading: false,
  error: null,
  pagination: {
    total: fallbackProductCatalog.length,
    pages: 1,
    current: 1,
    limit: 20,
  },
  categories: fallbackProductCategories,
  tags: fallbackProductTags,
  filters: {
    category: null,
    minPrice: null,
    maxPrice: null,
    tags: [],
    search: '',
  },
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      const nextProducts = action.payload.products || [];
      state.products = nextProducts.length > 0 ? nextProducts : fallbackProductCatalog;
      state.pagination = action.payload.pagination || {
        ...initialState.pagination,
        total: state.products.length,
      };
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    setCategories: (state, action) => {
      state.categories = action.payload?.length > 0 ? action.payload : fallbackProductCategories;
    },
    setTags: (state, action) => {
      state.tags = action.payload?.length > 0 ? action.payload : fallbackProductTags;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setProducts,
  setSelectedProduct,
  setCategories,
  setTags,
  setFilters,
  setLoading,
  setError,
  clearError,
} = productSlice.actions;
export default productSlice.reducer;
