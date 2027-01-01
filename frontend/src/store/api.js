import { createApi } from '@reduxjs/toolkit/query/react';
import { client } from '../api/client';
import { notified } from './notificationSlice';
import { sessionEnded } from './sessionSlice';

const baseQuery = async (request, { dispatch, getState, signal }) => {
  const options = typeof request === 'string' ? { url: request } : request;
  const { token } = getState().session;

  try {
    const { data } = await client.request({
      ...options,
      signal,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return { data };
  } catch (error) {
    const status = error.response?.status;
    if (status === 401 && token && getState().session.token === token) {
      dispatch(sessionEnded());
      dispatch(notified('error', 'Please sign in again'));
    }
    return {
      error: {
        status,
        message:
          error.response?.data?.error ??
          'The server could not be reached. Please try again.',
      },
    };
  }
};

/** The one API client. Each area adds its calls in its own file. */
export const api = createApi({
  baseQuery,
  tagTypes: ['Session', 'Movie', 'Review', 'Actor'],
  endpoints: () => ({}),
});
