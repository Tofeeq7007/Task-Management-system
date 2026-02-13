import { configureStore } from "@reduxjs/toolkit";
import sidebarReducer from "../features/sidebarslice"
export default configureStore({
    reducer:{
        sidebar:sidebarReducer,
    }
})