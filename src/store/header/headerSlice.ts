import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { HeaderType } from "../../component/header/headerDetails";

const initialState: HeaderType = {
    name: "",
    professionalTitle: "",
    pitch: "",
  };
  
  const headerSlice = createSlice({
    name: "header",
    initialState,
    reducers: {
      setHeader(state, action: PayloadAction<HeaderType>) {
        return action.payload;
      },
      setHeaderField(state, action: PayloadAction<{ field: keyof HeaderType; value: string }>) {
        state[action.payload.field] = action.payload.value;
      },
      resetHeader() {
        return initialState;
      }
    },
  });
  
  export const { setHeader, setHeaderField, resetHeader } = headerSlice.actions;
  export default headerSlice.reducer;