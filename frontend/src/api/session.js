import { api } from '../store/api';
import { sessionStarted } from '../store/sessionSlice';

const post = url => data => ({ url, method: 'POST', data });

/** Cached answers belong to the earlier visitor, so they are dropped when somebody signs in. */
const startSession = async (_, { dispatch, queryFulfilled }) => {
  try {
    const { data } = await queryFulfilled;
    dispatch(api.util.resetApiState());
    dispatch(
      api.util.upsertQueryEntries([
        { endpointName: 'getSession', arg: undefined, value: data.user },
      ])
    );
    dispatch(sessionStarted(data.token));
  } catch {
    // The form shows the message.
  }
};

export const {
  useGetSessionQuery,
  useSignInMutation,
  useSignUpMutation,
  useVerifyEmailMutation,
  useResendCodeMutation,
  useForgetPasswordMutation,
  useCheckResetTokenQuery,
  useResetPasswordMutation,
} = api.injectEndpoints({
  endpoints: build => ({
    getSession: build.query({
      query: () => '/user/is-auth',
      transformResponse: ({ user }) => user,
      providesTags: ['Session'],
    }),
    signIn: build.mutation({
      query: post('/user/sign-in'),
      onQueryStarted: startSession,
    }),
    signUp: build.mutation({
      query: post('/user/create'),
      onQueryStarted: startSession,
    }),
    verifyEmail: build.mutation({
      query: post('/user/verify-email'),
      invalidatesTags: (result, error) => (error ? [] : ['Session']),
    }),
    resendCode: build.mutation({
      query: post('/user/resend-email-verification-token'),
    }),
    forgetPassword: build.mutation({ query: post('/user/forget-password') }),
    checkResetToken: build.query({
      query: token => post('/user/verify-pass-reset-token')({ token }),
    }),
    resetPassword: build.mutation({ query: post('/user/reset-password') }),
  }),
});
