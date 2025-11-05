import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../features/api/apiSlice";
import counterReducer from "../features/counters/countersSlice";


//our own middleware
// const myLogger = (store) => (next) => (action) => {
//     console.log(`Action:${JSON.stringify(action)}`);
//     console.log(`Current State:${JSON.stringify(store.getState())}`);
//     next(action)

// }

const store = configureStore({
    reducer: {
        "counters": counterReducer,
        [apiSlice.reducerPath]: apiSlice.reducer,
        
    },
    middleware: (getDefaultMiddlewares)=> getDefaultMiddlewares().concat(apiSlice.middleware)

});

export default store;