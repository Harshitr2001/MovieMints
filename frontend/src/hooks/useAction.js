import { useDispatch } from 'react-redux';
import { notified } from '../store/notificationSlice';

/**
 * Runs a mutation and reports how it went. Resolves to the answer, or to null when it failed.
 * The message can be a text or a function of the answer.
 */
export const useAction = () => {
  const dispatch = useDispatch();

  return async (mutation, message) => {
    try {
      const result = await mutation.unwrap();
      const text = typeof message === 'function' ? message(result) : message;
      if (text) dispatch(notified('success', text));
      return result;
    } catch (error) {
      dispatch(notified('error', error.message));
      return null;
    }
  };
};
