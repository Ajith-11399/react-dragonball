import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const PostSlice = createSlice({
    name: 'dragon ball',
    initialState: {
        data: [],
        detail: {},
        result: [],
        status: 'idle',
        error: null,
    },
    reducers: {
        fetchDragonBallstart: (state, action)=> {
            state.status = 'loading';
        },
        fetchDragonBallSuccess: (state, action)=> {
            state.status = 'success';
            state.data = action.payload;
        },
        fetchDetailSuccess: (state, action) => {
            state.status = "succeeded";
            state.detail = action.payload;
        },
        fetchSearchResults: (state, action)=> {
            state.status = "succeeded";
            state.result = action.payload;
        },
        fetchDragonBallError: (state, action)=> {
            state.status = 'failed';
            state.data = action.payload;
        },
    },
});


export const fetchDragonBall = (currentPage, limit)=> async(dispatch)=> {
    dispatch(fetchDragonBallstart());
    try {
        const response = await axios.get( `https://dragonball-api.com/api/characters?page=${currentPage}&limit=${limit}`);
        dispatch(fetchDragonBallSuccess(response.data));
    } catch (error) {
        dispatch(fetchDragonBallError(error.message));
    }
};

export const getOneDragonBall = (id)=> async(dispatch)=> {
    dispatch(fetchDragonBallstart());
    try {
        const response = await axios.get(`https://dragonball-api.com/api/characters/${id}`);
        dispatch(fetchDetailSuccess(response.data));
    } catch (error) {
        dispatch(fetchDragonBallError(error.message));
    }
};

export const searchResults = (page, items)=> async(dispatch)=> {
    dispatch(fetchDragonBallstart());
    try {
        const response = await axios.get(`https://dragonball-api.com/api/characters?page=${page}&limit=${items}`);
        dispatch(fetchSearchResults(response.data));
    } catch (error) {
        dispatch(fetchDragonBallError(error.message));
    }
};

export const { fetchDragonBallstart, fetchDragonBallSuccess, fetchDetailSuccess, fetchDragonBallError, fetchSearchResults } = PostSlice.actions;
export default PostSlice.reducer;