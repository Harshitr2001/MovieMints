import { api } from '../store/api';

const onSuccess = (result, error) => (error ? [] : ['Actor']);

export const {
  useGetActorQuery,
  useGetActorsQuery,
  useSearchActorsQuery,
  useCreateActorMutation,
  useUpdateActorMutation,
  useDeleteActorMutation,
} = api.injectEndpoints({
  endpoints: build => ({
    getActor: build.query({
      query: id => `/actor/single/${id}`,
      transformResponse: ({ actor }) => actor,
      providesTags: ['Actor'],
    }),
    getActors: build.query({
      query: params => ({ url: '/actor/actors', params }),
      providesTags: ['Actor'],
    }),
    searchActors: build.query({
      query: name => ({ url: '/actor/search', params: { name } }),
      transformResponse: ({ results }) => results,
      providesTags: ['Actor'],
    }),
    createActor: build.mutation({
      query: data => ({ url: '/actor/create', method: 'POST', data }),
      invalidatesTags: onSuccess,
    }),
    updateActor: build.mutation({
      query: ({ id, data }) => ({
        url: `/actor/update/${id}`,
        method: 'POST',
        data,
      }),
      invalidatesTags: onSuccess,
    }),
    deleteActor: build.mutation({
      query: id => ({ url: `/actor/${id}`, method: 'DELETE' }),
      invalidatesTags: onSuccess,
    }),
  }),
});
