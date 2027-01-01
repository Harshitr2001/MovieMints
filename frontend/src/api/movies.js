import { api } from '../store/api';

const onSuccess = tags => (result, error) => (error ? [] : tags);

export const {
  useGetLatestUploadsQuery,
  useGetTopRatedQuery,
  useGetImageCreditsQuery,
  useGetMovieQuery,
  useGetRelatedMoviesQuery,
  useSearchPublicMoviesQuery,
  useGetMoviesQuery,
  useSearchMoviesQuery,
  useGetMovieForUpdateQuery,
  useUploadTrailerMutation,
  useCreateMovieMutation,
  useUpdateMovieMutation,
  useDeleteMovieMutation,
  useGetAppInfoQuery,
  useGetMostRatedQuery,
} = api.injectEndpoints({
  endpoints: build => ({
    getLatestUploads: build.query({
      query: () => '/movie/latest-uploads',
      transformResponse: ({ movies }) => movies,
      providesTags: ['Movie'],
    }),
    getTopRated: build.query({
      query: type => ({ url: '/movie/top-rated', params: { type } }),
      transformResponse: ({ movies }) => movies,
      providesTags: ['Movie', 'Review'],
    }),
    getImageCredits: build.query({
      query: () => '/movie/image-credits',
      providesTags: ['Movie', 'Actor'],
    }),
    getMovie: build.query({
      query: id => `/movie/single/${id}`,
      transformResponse: ({ movie }) => movie,
      providesTags: ['Movie', 'Review', 'Actor'],
    }),
    getRelatedMovies: build.query({
      query: id => `/movie/related/${id}`,
      transformResponse: ({ movies }) => movies,
      providesTags: ['Movie', 'Review'],
    }),
    searchPublicMovies: build.query({
      query: title => ({ url: '/movie/search-public', params: { title } }),
      transformResponse: ({ results }) => results,
      providesTags: ['Movie', 'Review'],
    }),

    getMovies: build.query({
      query: params => ({ url: '/movie/movies', params }),
      providesTags: ['Movie'],
    }),
    searchMovies: build.query({
      query: title => ({ url: '/movie/search', params: { title } }),
      transformResponse: ({ results }) => results,
      providesTags: ['Movie'],
    }),
    getMovieForUpdate: build.query({
      query: id => `/movie/for-update/${id}`,
      transformResponse: ({ movie }) => movie,
      providesTags: ['Movie', 'Actor'],
    }),
    uploadTrailer: build.mutation({
      query: ({ file, onProgress }) => {
        const data = new FormData();
        data.append('video', file);
        return {
          url: '/movie/upload-trailer',
          method: 'POST',
          data,
          onUploadProgress: ({ progress = 0 }) =>
            onProgress(Math.round(progress * 100)),
        };
      },
    }),
    createMovie: build.mutation({
      query: data => ({ url: '/movie/create', method: 'POST', data }),
      invalidatesTags: onSuccess(['Movie']),
    }),
    updateMovie: build.mutation({
      query: ({ id, data }) => ({
        url: `/movie/update/${id}`,
        method: 'PATCH',
        data,
      }),
      invalidatesTags: onSuccess(['Movie']),
    }),
    deleteMovie: build.mutation({
      query: id => ({ url: `/movie/${id}`, method: 'DELETE' }),
      invalidatesTags: onSuccess(['Movie', 'Review']),
    }),

    getAppInfo: build.query({
      query: () => '/admin/app-info',
      transformResponse: ({ appInfo }) => appInfo,
      providesTags: ['Movie', 'Review'],
    }),
    getMostRated: build.query({
      query: () => '/admin/most-rated',
      transformResponse: ({ movies }) => movies,
      providesTags: ['Movie', 'Review'],
    }),
  }),
});
