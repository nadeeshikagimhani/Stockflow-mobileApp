import { AddedProduct } from '@/types/AddedProduct';
import { Product } from '@/types/Product';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type ProductState = {
  addedProducts: AddedProduct[],
  allProducts: Product[]
};

const initialState: ProductState = {
  addedProducts: [],
  allProducts: []
};

const ProductSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setAddedProducts: (state, action: PayloadAction<AddedProduct[]>) => {
      state.addedProducts = action.payload;
    },
    setAllProducts: (state, action: PayloadAction<Product[]>) => {
      state.allProducts = action.payload;
  },
  },
});

export const { setAddedProducts, setAllProducts } = ProductSlice.actions;
export default ProductSlice.reducer; // the reducer, NOT .actions