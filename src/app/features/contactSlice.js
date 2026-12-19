import { createSlice } from '@reduxjs/toolkit';

const contact = createSlice({
  name: 'contact',
  initialState: 'idle',
  reducers: {
    setStatus: (_, action) => action.payload,
  },
});

export const { setStatus } = contact.actions;
export default contact.reducer;
