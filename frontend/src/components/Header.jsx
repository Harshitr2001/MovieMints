import { Link, useNavigate, useSearchParams } from 'react-router';
import { useSession } from '../hooks/useSession';
import { Button, ButtonLink } from './Button';
import { SearchForm } from './SearchForm';

export const Header = () => {
  const { user, signOut } = useSession();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get('title') ?? '';

  const handleSearch = text =>
    navigate(`/movie/search?${new URLSearchParams({ title: text })}`);

  return (
    <header className="border-b border-line bg-secondary">
      <div className="mx-auto flex max-w-screen-xl items-center gap-2 px-4 py-3 sm:gap-6">
        <Link to="/" className="text-lg font-bold sm:text-xl sm:tracking-wide">
          MovieMints
        </Link>
        <SearchForm
          key={title}
          label="Search movies"
          initialValue={title}
          onSearch={handleSearch}
          className="ml-auto w-full max-w-xs"
        />
        {user ? (
          <Button variant="link" onClick={signOut}>
            Log out
          </Button>
        ) : (
          <ButtonLink to="/auth/signin">Login</ButtonLink>
        )}
      </div>
    </header>
  );
};
