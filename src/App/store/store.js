import { configureStore } from '@reduxjs/toolkit';
import AuthReducer from '../features/AuthSlice';
import ExpenseReducer from '../features/ExpenseSlice';
 export const store=configureStore({
reducer:{
auth:AuthReducer,
expenses:ExpenseReducer,
}
})