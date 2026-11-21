import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { EducationDataType } from "../../component/education";

type EducationState = EducationDataType[];

const initialState: EducationState = [
  {
    studyProgram: "BSc Computer Science",
    institute: "University of California, Berkeley",
    startMonth: "September",
    startYear: "2015",
    endMonth: "May",
    endYear: "2019",
    city: "Berkeley, CA",
    course: "Software Engineering and Human-Computer Interaction",
    grade: "3.8 GPA",
  },
  {
    studyProgram: "MS Human-Centered Design",
    institute: "University of Washington",
    startMonth: "September",
    startYear: "2012",
    endMonth: "June",
    endYear: "2014",
    city: "Seattle, WA",
    course: "Interaction Design, Design Research, UX Strategy",
    grade: "3.9 GPA",
  },
  {
    studyProgram: "BSc Information Systems",
    institute: "University of Texas at Austin",
    startMonth: "August",
    startYear: "2008",
    endMonth: "May",
    endYear: "2012",
    city: "Austin, TX",
    course: "Web Systems, Data Modeling, Product Design",
    grade: "3.7 GPA",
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
        startMonth: "",
        startYear: "",
        endMonth: "",
        endYear: "",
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
      action: PayloadAction<{
        index: number;
        field: keyof EducationDataType;
        value: any;
      }>,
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
