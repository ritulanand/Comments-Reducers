import { configureStore } from "@reduxjs/toolkit";

// const { commentsReducer } = require("./redux/reducers/commentsReducer");
import { commentsReducer } from "./redux/reducers/commentsReducers";
export const store = configureStore({
  reducer: { commentsReducer },
});
