import { createSlice } from '@reduxjs/toolkit';
import { setActiveMoment, setActiveService } from './apiSlice';

const emptyForm = { expanded: false, first: '', last: '', email: '', reviewed: false };
const initialState = { slot: null, ...emptyForm };

const reservationSlice = createSlice({
  name: 'reservation',
  initialState,
  reducers: {
    selectSlot(state, action) {
      state.slot = action.payload;
      state.reviewed = false;
    },
    toggleForm(state) {
      if (state.expanded) Object.assign(state, emptyForm);
      else state.expanded = true;
    },
    changeName(state, { payload: { name, value } }) {
      if (name !== 'first' && name !== 'last' && name !== 'email') return;
      state[name] = value;
      state.reviewed = false;
    },
    reviewReservation(state) {
      state.reviewed = true;
    },
    resetReservation: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(setActiveMoment, () => initialState)
      .addCase(setActiveService, state => {
        state.slot = null;
        state.expanded = false;
        state.reviewed = false;
      });
  },
});

export const { selectSlot, toggleForm, changeName, reviewReservation, resetReservation } = reservationSlice.actions;
export default reservationSlice.reducer;
