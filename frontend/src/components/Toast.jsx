import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { notificationClosed } from '../store/notificationSlice';

const VISIBLE_FOR = 4000;

/** Uses a popover, because only the browser's top layer is drawn above an open dialog. */
export const Toast = () => {
  const dispatch = useDispatch();
  const notification = useSelector(state => state.notification);
  const popover = useRef(null);

  useEffect(() => {
    if (!notification) return;
    const element = popover.current;
    element.showPopover();
    const timer = setTimeout(() => dispatch(notificationClosed()), VISIBLE_FOR);
    return () => {
      clearTimeout(timer);
      if (element.isConnected) element.hidePopover();
    };
  }, [notification, dispatch]);

  return (
    <div
      ref={popover}
      popover="manual"
      role="status"
      className={`mx-auto mt-20 w-max max-w-[calc(100%-2rem)] rounded-md px-4 py-2.5 font-medium text-white shadow-lg ${
        notification?.type === 'success' ? 'bg-green-700' : 'bg-red-600'
      }`}
    >
      {notification?.text}
    </div>
  );
};
