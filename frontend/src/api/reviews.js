import { api } from '../store/api';

const onSuccess = (result, error) => (error ? [] : ['Review']);

export const {
  useGetReviewsQuery,
  useAddReviewMutation,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} = api.injectEndpoints({
  endpoints: build => ({
    getReviews: build.query({
      query: movieId => `/review/get-reviews-by-movie/${movieId}`,
      transformResponse: ({ movie }) => movie,
      providesTags: ['Movie', 'Review'],
    }),
    addReview: build.mutation({
      query: ({ movieId, ...data }) => ({
        url: `/review/add/${movieId}`,
        method: 'POST',
        data,
      }),
      invalidatesTags: onSuccess,
    }),
    updateReview: build.mutation({
      query: ({ id, ...data }) => ({
        url: `/review/${id}`,
        method: 'PATCH',
        data,
      }),
      invalidatesTags: onSuccess,
    }),
    deleteReview: build.mutation({
      query: id => ({ url: `/review/${id}`, method: 'DELETE' }),
      invalidatesTags: onSuccess,
    }),
  }),
});
