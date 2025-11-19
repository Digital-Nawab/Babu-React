import { createSlice } from "@reduxjs/toolkit";

const validationSlice = createSlice({
  name: "applicationFormvalidation",
  initialState: {
    current: 0,
    next: "/academic_info",
    prev: "/academic_info",
    isTouched: false,
    fieldValidity: [],
    isSectionValid: {
      0: false,
      1: false,
      2: false,
      3: false,
    },
    isFormValid: false,
    isApplicationFormValid: false,
  },

  reducers: {
    setIsTouched(state) {
      state.isTouched = true;
    },
    setfieldValidity(state, action) {
      const newItem = action.payload;
      const existingItem = state.fieldValidity.find(
        (item) => item.id === newItem.id
      );

      if (!existingItem) {
        state.fieldValidity.push({
          ...newItem,
        });
      } else {
        existingItem.isValid = newItem.isValid;
      }
      let formValid = true;
      state.fieldValidity.forEach((element) => {
        formValid = formValid && element.isValid;
      });
      state.isFormValid = formValid;
    },
    setCurrent(state, action) {
      state.current = action.payload;
    },
    setSectionValidity(state, action) {
      state.isSectionValid[action.payload] = true;
      let tempValid = true;

      Object.values(state.isSectionValid).forEach((element) => {
        tempValid = tempValid && element;
      });
      state.isApplicationFormValid = tempValid;
    },
    setNext(state, action) {
      state.next = action.payload;
    },
    setPrev(state, action) {
      state.prev = action.payload;
    },
    removefieldValidity(state, action) {
      state.fieldValidity = state.fieldValidity.filter(
        (item) => item.id !== action.payload
      );
    },
    reset(state) {
      state.isTouched = false;
      state.isFormValid = false;
      state.fieldValidity = [];
    },
    finalReset(state) {
      state.current = 0;
      state.next = "/applicationForm";
      state.prev = "/applicationForm";
      state.isTouched = false;
      state.fieldValidity = [];
      state.isSectionValid = {
        0: false,
        1: false,
        2: false,
        3: false,
      };
      state.isFormValid = false;
      state.isApplicationFormValid = false;
    },
  },
});


export const validationActions = validationSlice.actions;
export default validationSlice;