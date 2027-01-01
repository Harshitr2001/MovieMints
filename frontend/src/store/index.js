import { configureStore } from '@reduxjs/toolkit';
import { api } from './api';
import { notificationReducer } from './notificationSlice';
import { persistSession, sessionReducer } from './sessionSlice';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    notification: notificationReducer,
    session: sessionReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(api.middleware),
});

persistSession(store);
