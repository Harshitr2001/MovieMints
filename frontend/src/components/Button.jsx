import { ImSpinner3 } from 'react-icons/im';
import { Link } from 'react-router';

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-60';

const variants = {
  solid: 'bg-white px-4 py-2 text-primary hover:bg-neutral-300',
  outline: 'border border-line px-4 py-2 hover:border-white',
  danger: 'bg-red-500 px-4 py-2 text-white hover:bg-red-600',
  link: 'text-white underline-offset-4 hover:underline',
  icon: 'size-10 text-lg text-neutral-300 hover:bg-white/10 hover:text-white',
};

export const Button = ({
  variant = 'solid',
  type = 'button',
  busy = false,
  disabled,
  className = '',
  children,
  ...props
}) => (
  <button
    type={type}
    disabled={busy || disabled}
    className={`${base} ${variants[variant]} ${className}`}
    {...props}
  >
    {busy && <ImSpinner3 className="animate-spin" aria-hidden />}
    {children}
  </button>
);

export const ButtonLink = ({
  variant = 'solid',
  className = '',
  children,
  ...props
}) => (
  <Link className={`${base} ${variants[variant]} ${className}`} {...props}>
    {children}
  </Link>
);
