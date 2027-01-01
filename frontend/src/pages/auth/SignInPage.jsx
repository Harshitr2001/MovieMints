import { useSignInMutation } from '../../api/session';
import { TextField } from '../../components/fields';
import { useAction } from '../../hooks/useAction';
import { AuthForm, AuthLink } from './AuthForm';

export const SignInPage = () => {
  const [signIn, { isLoading }] = useSignInMutation();
  const run = useAction();

  return (
    <AuthForm
      title="Sign in"
      button="Sign in"
      busy={isLoading}
      onSubmit={values => run(signIn(values))}
    >
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
      <div className="flex justify-between">
        <AuthLink to="/auth/forget-password">Forgot password</AuthLink>
        <AuthLink to="/auth/signup">Sign up</AuthLink>
      </div>
    </AuthForm>
  );
};
