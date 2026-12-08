
import { combineReducers } from "@reduxjs/toolkit";
import projectReducer from "./slices/projectSlice";

const rootReducer = combineReducers({
    projects: projectReducer
});

export default rootReducer;
