import { useDispatch } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router';
import {
  useCheckResetTokenQuery,
  useResetPasswordMutation,
} from '../../api/session';
import { ButtonLink } from '../../components/Button';
import { TextField } from '../../components/fields';
import { Loader, StateMessage } from '../../components/StateMessage';
import { useAction } from '../../hooks/useAction';
import { useSession } from '../../hooks/useSession';
import { notified } from '../../store/notificationSlice';
import { AuthForm } from './AuthForm';

export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') ?? '';
  const check = useCheckResetTokenQuery(token);
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const { user, signOut } = useSession();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const run = useAction();

  if (check.isLoading) return <Loader />;
  if (check.error) {
    return (
      <StateMessage title={check.error.message}>
        <ButtonLink to="/auth/forget-password">Get a new link</ButtonLink>
      </StateMessage>
    );
  }

  const handleSubmit = async ({ newPassword, repeated }) => {
    if (newPassword !== repeated) {
      dispatch(notified('error', 'The passwords do not match'));
      return;
    }
    const changed = await run(
      resetPassword({ token, newPassword }),
      ({ message }) => message
    );
    if (!changed) return;
    navigate('/auth/signin', { replace: true });
    // The change ended every session, including one in this browser.
    if (user) signOut();
  };

  return (
    <AuthForm
      title="Choose a new password"
      button="Change password"
      busy={isLoading}
      onSubmit={handleSubmit}
    >
      <TextField
        label="New password (at least 8 characters)"
        name="newPassword"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
      />
      <TextField
        label="Repeat the new password"
        name="repeated"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
      />
    </AuthForm>
  );
};
