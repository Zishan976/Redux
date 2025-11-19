import { configureStore } from "@reduxjs/toolkit";
import countersReducers from '../features/counters/countersSlice'
import postsReducer from '../features/posts/postSlice'

const store = configureStore({
    reducer: {
        counters: countersReducers,
        posts: postsReducer,
    }
});

export default store;