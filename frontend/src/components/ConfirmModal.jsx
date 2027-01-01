import { Button } from './Button';
import { Modal } from './Modal';

export const ConfirmModal = ({ children, busy, onConfirm, onClose }) => (
  <Modal title="Are you sure?" onClose={onClose}>
    <p className="text-subtle">{children}</p>
    <div className="mt-6 flex justify-end gap-3">
      <Button variant="outline" onClick={onClose} disabled={busy}>
        Cancel
      </Button>
      <Button variant="danger" onClick={onConfirm} busy={busy}>
        Delete
      </Button>
    </div>
  </Modal>
);
