import { Navigate } from 'react-router';
import {
  useResendCodeMutation,
  useVerifyEmailMutation,
} from '../../api/session';
import { Button } from '../../components/Button';
import { TextField } from '../../components/fields';
import { useAction } from '../../hooks/useAction';
import { useSession } from '../../hooks/useSession';
import { AuthForm, AuthLink } from './AuthForm';

const showMessage = ({ message }) => message;

export const VerifyEmailPage = () => {
  const { user } = useSession();
  const [verifyEmail, verifying] = useVerifyEmailMutation();
  const [resendCode, resending] = useResendCodeMutation();
  const run = useAction();

  if (!user) return <Navigate to="/auth/signin" replace />;
  if (user.isVerified) return <Navigate to="/" replace />;

  return (
    <AuthForm
      title="Verify your email"
      button="Verify account"
      busy={verifying.isLoading}
      onSubmit={values => run(verifyEmail(values), showMessage)}
    >
      <p className="text-center text-subtle">
        Enter the 6 digit code we sent to{' '}
        <span className="break-all text-white">{user.email}</span>
      </p>
      <TextField
        label="Code"
        name="OTP"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]{6}"
        title="Six digits"
        maxLength={6}
        autoFocus
        required
      />
      <div className="flex justify-between text-sm">
        <Button
          variant="link"
          className="text-sm"
          busy={resending.isLoading}
          onClick={() => run(resendCode(), showMessage)}
        >
          Send a new code
        </Button>
        <AuthLink to="/">Skip for now</AuthLink>
      </div>
    </AuthForm>
  );
};
