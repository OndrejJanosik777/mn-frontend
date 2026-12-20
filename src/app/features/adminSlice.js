import { createSlice } from '@reduxjs/toolkit';

const initialState = { rows: null, week: '', editing: null, notice: '', loading: false };
const admin = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    updateAdmin(state, action) { Object.assign(state, action.payload); },
    logout: () => initialState,
  },
});
export const { updateAdmin, logout } = admin.actions;
export default admin.reducer;
