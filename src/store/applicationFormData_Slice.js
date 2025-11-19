import { createSlice } from "@reduxjs/toolkit";

const applicationFormDataSlice = createSlice({
  name: "applicationFormData",
  initialState: {
    applicationFormData: { basicData: {}, academicInfo: {}, paymentInfo: {} },
  },
  reducers: {
    setApplicationData(state, action) {
      const item = action.payload;
      state.applicationFormData[item.id][item.name] = item.value;
    },
    removeApplicationData(state, action) {
      const item = action.payload;
      delete state.applicationFormData[item.id][item.name];
    },
    finalReset(state) {
      state.applicationFormData = {
        basicData: {},
        academicInfo: {},
        paymentInfo: {},
      };
    },
  },
});

export const ApplicationFormAction = applicationFormDataSlice.actions;
export default applicationFormDataSlice;
