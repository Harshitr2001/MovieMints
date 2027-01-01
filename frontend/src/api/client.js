import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '/api';

export const client = axios.create({ baseURL });

/** Files stored by a local API have relative addresses. Hosted files pass through unchanged. */
export const mediaUrl = url =>
  url && new URL(url, new URL(baseURL, window.location.origin)).href;
