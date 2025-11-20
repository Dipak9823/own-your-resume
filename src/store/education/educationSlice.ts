import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { EducationDataType } from "../../component/education";

type EducationState = EducationDataType[];

const initialState: EducationState = [
  {
    studyProgram: "",
    institute: "",
    startEndDate: "",
    city: "",
    course: "",
    grade: "",
  },
];

const educationSlice = createSlice({
  name: "education",
  initialState,
  reducers: {
    setEducation(_, action: PayloadAction<EducationDataType[]>) {
      return action.payload;
    },
    addEducation(state) {
      state.push({
        studyProgram: "",
        institute: "",
        startEndDate: "",
        city: "",
        course: "",
        grade: "",
      });
    },
    removeEducation(state, action: PayloadAction<number>) {
      state.splice(action.payload, 1);
    },
    updateEducationField(
      state,
      action: PayloadAction<{ index: number; field: keyof EducationDataType; value: any }>
    ) {
      const { index, field, value } = action.payload;
      state[index][field] = value;
    },
    resetEducation() {
      return initialState;
    },
  },
});

export const {
  setEducation,
  addEducation,
  removeEducation,
  updateEducationField,
  resetEducation,
} = educationSlice.actions;

export default educationSlice.reducer;
