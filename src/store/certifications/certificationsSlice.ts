import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CertificationsDataType } from "../../component/certifications";
import { createEntryId } from "../createEntryId";

type CertificationsState = CertificationsDataType[];
const initialState: CertificationsState = [];

const certificationsSlice = createSlice({
  name: "certifications",
  initialState,
  reducers: {
    setCertifications(_, action: PayloadAction<CertificationsDataType[]>) { return action.payload; },
    addCertification(state) {
      state.push({ id: createEntryId(), name: "", issuer: "", issueDate: "", expiryDate: "", credentialUrl: "" });
    },
    removeCertification(state, action: PayloadAction<number>) { state.splice(action.payload, 1); },
    updateCertificationField(state, action: PayloadAction<{ index: number; field: keyof CertificationsDataType; value: string }>) {
      const { index, field, value } = action.payload;
      state[index][field] = value;
    },
    resetCertifications() { return initialState; },
  },
});

export const { setCertifications, addCertification, removeCertification, updateCertificationField, resetCertifications } = certificationsSlice.actions;
export default certificationsSlice.reducer;
