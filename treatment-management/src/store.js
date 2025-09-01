import { configureStore } from "@reduxjs/toolkit";
import treatmentReducer from "./features/treatments/treatmentSlice";

const store = configureStore({
  reducer: {
    treatments: treatmentReducer,
  },
});

export default store;
