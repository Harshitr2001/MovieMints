import { createSlice } from '@reduxjs/toolkit';

const TOKEN_KEY = 'auth-token';

const sessionSlice = createSlice({
  name: 'session',
  initialState: () => ({ token: localStorage.getItem(TOKEN_KEY) }),
  reducers: {
    sessionStarted: (state, { payload }) => {
      state.token = payload;
    },
    sessionEnded: state => {
      state.token = null;
    },
  },
});

export const { sessionStarted, sessionEnded } = sessionSlice.actions;
export const sessionReducer = sessionSlice.reducer;

/** Keeps the sign-in after a page reload. */
export const persistSession = store => {
  let saved = store.getState().session.token;
  store.subscribe(() => {
    const { token } = store.getState().session;
    if (token === saved) return;
    saved = token;
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  });
};
