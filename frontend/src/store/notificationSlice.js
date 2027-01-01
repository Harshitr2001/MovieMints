import { createSlice, nanoid } from '@reduxjs/toolkit';

const notificationSlice = createSlice({
  name: 'notification',
  initialState: null,
  reducers: {
    notified: {
      reducer: (state, { payload }) => payload,
      prepare: (type, text) => ({ payload: { id: nanoid(), type, text } }),
    },
    notificationClosed: () => null,
  },
});

export const { notified, notificationClosed } = notificationSlice.actions;
export const notificationReducer = notificationSlice.reducer;
