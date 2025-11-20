import { configureStore } from "@reduxjs/toolkit";

import headerReducer from "./header/headerSlice";
import contactReducer from "./contactDetails/contactDetailsSlice";
import workExperienceReducer from "./workExperience/workExperienceSlice";
import educationReducer from "./education/educationSlice";
import projectsReducer from "./project/projectSlice";
import achievementsReducer from "./achievements/achievementsSlice";
import languagesReducer from "./language/languageSlice";
import skillsReducer from "./skills/skillsSlice";

export const store = configureStore({
  reducer: {
    header: headerReducer,
    contactDetails: contactReducer,
    workExperience: workExperienceReducer,
    education: educationReducer,
    projects: projectsReducer,
    achievements: achievementsReducer,
    languages: languagesReducer,
    skills: skillsReducer, // <-- wired
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
