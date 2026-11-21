import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type LanguagesState = string[];

const initialState: LanguagesState = ["English", "Spanish"];

const languagesSlice = createSlice({
  name: "languages",
  initialState,
  reducers: {
    setLanguages(_, action: PayloadAction<string[]>) {
      return action.payload;
    },
    addLanguage(state, action: PayloadAction<string | undefined>) {
      state.push(action.payload ?? "");
    },
    updateLanguage(
      state,
      action: PayloadAction<{ index: number; value: string }>,
    ) {
      state[action.payload.index] = action.payload.value;
    },
    removeLanguage(state, action: PayloadAction<number>) {
      state.splice(action.payload, 1);
    },
    resetLanguages() {
      return initialState;
    },
  },
});

export const {
  setLanguages,
  addLanguage,
  updateLanguage,
  removeLanguage,
  resetLanguages,
} = languagesSlice.actions;

export default languagesSlice.reducer;
