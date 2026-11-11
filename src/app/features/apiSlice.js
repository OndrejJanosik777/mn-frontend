import { createSlice } from '@reduxjs/toolkit';
import moment from 'moment';

export const apiSlice = createSlice({
    name: 'api',
    initialState: {
        activeService: 0,
        activeMoment: moment(),
        activeKW: moment().format("WW"),
    },
    reducers: {
        setActiveService: (state, action) => {
            state.activeService = action.payload;
        },
        setActiveMoment: (state, action) => {
            state.activeMoment = action.payload;
        },
        setActiveKW: (state, action) => {
            state.activeKW = action.payload;
        }
    }
})

export const { setActiveService, setActiveMoment, setActiveKW } = apiSlice.actions;

export default apiSlice.reducer;