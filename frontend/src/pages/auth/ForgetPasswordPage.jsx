import { useForgetPasswordMutation } from '../../api/session';
import { TextField } from '../../components/fields';
import { useAction } from '../../hooks/useAction';
import { AuthForm, AuthLink } from './AuthForm';

export const ForgetPasswordPage = () => {
  const [forgetPassword, { isLoading }] = useForgetPasswordMutation();
  const run = useAction();

  return (
    <AuthForm
      title="Forgot your password?"
      button="Send link"
      busy={isLoading}
      onSubmit={values => run(forgetPassword(values), ({ message }) => message)}
    >
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <div className="flex justify-between">
        <AuthLink to="/auth/signin">Sign in</AuthLink>
        <AuthLink to="/auth/signup">Sign up</AuthLink>
      </div>
    </AuthForm>
  );
};
