import { configureStore } from "@reduxjs/toolkit";

import headerReducer from "./header/headerSlice";
import contactReducer from "./contactDetails/contactDetailsSlice";
import workExperienceReducer from "./workExperience/workExperienceSlice";
import educationReducer from "./education/educationSlice";
import projectsReducer from "./project/projectSlice";
import achievementsReducer from "./achievements/achievementsSlice";
import languagesReducer from "./language/languageSlice";
import skillsReducer from "./skills/skillsSlice";
import certificationsReducer from "./certifications/certificationsSlice";

export const store = configureStore({
  reducer: {
    header: headerReducer,
    contactDetails: contactReducer,
    workExperience: workExperienceReducer,
    education: educationReducer,
    projects: projectsReducer,
    achievements: achievementsReducer,
    languages: languagesReducer,
    skills: skillsReducer,
    certifications: certificationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
