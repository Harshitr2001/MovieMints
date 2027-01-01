import { useDispatch, useSelector } from 'react-redux';
import { useGetSessionQuery } from '../api/session';
import { api } from '../store/api';
import { sessionEnded } from '../store/sessionSlice';

export const useSession = () => {
  const dispatch = useDispatch();
  const hasToken = useSelector(state => Boolean(state.session.token));
  const { currentData: user, isLoading } = useGetSessionQuery(undefined, {
    skip: !hasToken,
  });

  const signOut = () => {
    dispatch(sessionEnded());
    dispatch(api.util.resetApiState());
  };

  return {
    user: hasToken ? user : undefined,
    isAdmin: hasToken && user?.role === 'admin',
    isLoading: hasToken && isLoading,
    signOut,
  };
};
