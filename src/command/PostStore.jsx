import { configureStore } from "@reduxjs/toolkit";
import PostReducer from './PostSlice';


const DragonBallStore = configureStore({
    reducer: {
        DragonBallReducer: PostReducer,
    }
});

export default DragonBallStore;