import { configureStore } from "@reduxjs/toolkit";
import validationSlice from "./validationSlice";
import applicationFormDataSlice from "./applicationFormData_Slice";
import searchSlice from "./searchSlice";

const store = configureStore({
  reducer: {
    validation: validationSlice.reducer,
    applicationData: applicationFormDataSlice.reducer,
    search: searchSlice.reducer,
  },
});

export default store;
