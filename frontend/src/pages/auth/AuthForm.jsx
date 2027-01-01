import { Link, useLocation } from 'react-router';
import { Button } from '../../components/Button';
import { usePageTitle } from '../../hooks/usePageTitle';

export const AuthCard = ({ title, children }) => {
  usePageTitle(title);

  return (
    <div className="mx-auto mt-6 max-w-sm rounded-lg border border-line bg-secondary p-6 sm:mt-12">
      <h1 className="mb-5 text-center text-2xl font-semibold">{title}</h1>
      {children}
    </div>
  );
};

/** Calls onSubmit with an object of the form's values. */
export const AuthForm = ({ title, button, busy, onSubmit, children }) => {
  const handleSubmit = event => {
    event.preventDefault();
    onSubmit(Object.fromEntries(new FormData(event.currentTarget)));
  };

  return (
    <AuthCard title={title}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {children}
        <Button type="submit" busy={busy} className="w-full">
          {button}
        </Button>
      </form>
    </AuthCard>
  );
};

/** Keeps the page to return to while moving between the sign-in and sign-up forms. */
export const AuthLink = ({ to, children }) => {
  const { state } = useLocation();

  return (
    <Link
      to={to}
      state={state}
      className="text-sm text-subtle underline-offset-4 hover:text-white hover:underline"
    >
      {children}
    </Link>
  );
};
