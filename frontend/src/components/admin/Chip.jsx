import { AiOutlineClose } from 'react-icons/ai';

export const Chip = ({ children, onRemove }) => (
  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 py-1 pr-1 pl-3 text-sm">
    {children}
    <button
      type="button"
      aria-label={`Remove ${children}`}
      onClick={onRemove}
      className="grid size-6 place-items-center rounded-full text-subtle hover:bg-white/10 hover:text-white"
    >
      <AiOutlineClose size={12} />
    </button>
  </span>
);
