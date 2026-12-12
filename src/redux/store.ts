import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import ProductSlice from './slices/ProductSlice';

export const store = configureStore({
  reducer: {
    Product: ProductSlice, // read it as state.NewStock
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelecter = useSelector.withTypes<RootState>()