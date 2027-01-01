import { useEffect, useId, useRef } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { Button } from './Button';

/** A native dialog, so focus stays inside and Escape closes it. Render it only while it is open. */
export const Modal = ({ title, onClose, children }) => {
  const dialog = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  const closeFromBackdrop = event => {
    if (event.target === dialog.current) onClose();
  };

  const handleCancel = event => {
    event.preventDefault();
    onClose();
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onMouseDown={closeFromBackdrop}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg border border-line bg-secondary text-white shadow-2xl"
    >
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id={titleId} className="text-xl font-semibold">
            {title}
          </h2>
          <Button
            variant="icon"
            aria-label="Close"
            onClick={onClose}
            className="-mr-2"
          >
            <AiOutlineClose />
          </Button>
        </div>
        {children}
      </div>
    </dialog>
  );
};
