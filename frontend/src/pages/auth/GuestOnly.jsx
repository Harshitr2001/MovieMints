import { Navigate, Outlet, useLocation } from 'react-router';
import { useSession } from '../../hooks/useSession';

/** Moves people on once they are signed in, back to the page they came from. */
export const GuestOnly = () => {
  const { user } = useSession();
  const { state } = useLocation();

  if (!user) return <Outlet />;
  const target = user.isVerified ? (state?.from ?? '/') : '/auth/verification';
  return <Navigate to={target} replace />;
};
