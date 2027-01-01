import { useSignUpMutation } from '../../api/session';
import { TextField } from '../../components/fields';
import { useAction } from '../../hooks/useAction';
import { AuthForm, AuthLink } from './AuthForm';

export const SignUpPage = () => {
  const [signUp, { isLoading }] = useSignUpMutation();
  const run = useAction();

  return (
    <AuthForm
      title="Sign up"
      button="Sign up"
      busy={isLoading}
      onSubmit={values => run(signUp(values))}
    >
      <TextField
        label="Name"
        name="name"
        autoComplete="name"
        maxLength={60}
        required
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <TextField
        label="Password (at least 8 characters)"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
      />
      <div className="text-right">
        <AuthLink to="/auth/signin">I already have an account</AuthLink>
      </div>
    </AuthForm>
  );
};
