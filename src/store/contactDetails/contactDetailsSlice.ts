import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ContactDetailsType } from "../../component/contactDetails";

const initialState: ContactDetailsType = {
  email: "",
  linkedin: "",
  mobileNo: "",
};

const contactSlice = createSlice({
  name: "contactDetails",
  initialState,
  reducers: {
    setContact(state, action: PayloadAction<ContactDetailsType>) {
      return action.payload;
    },
    setContactField(
      state,
      action: PayloadAction<{ field: keyof ContactDetailsType; value: string }>,
    ) {
      state[action.payload.field] = action.payload.value;
    },
    resetContact() {
      return initialState;
    },
  },
});

export const { setContact, setContactField, resetContact } =
  contactSlice.actions;
export default contactSlice.reducer;
