import { AiOutlineHome, AiOutlinePlus } from 'react-icons/ai';
import { BiMoviePlay } from 'react-icons/bi';
import { FaUserNinja } from 'react-icons/fa';
import { FiLogOut } from 'react-icons/fi';
import { useState } from 'react';
import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
  useSearchParams,
} from 'react-router';
import { useSession } from '../hooks/useSession';
import { ActorModal } from './admin/ActorModal';
import { Button, ButtonLink } from './Button';
import { ImageCredits } from './ImageCredits';
import { SearchForm } from './SearchForm';

const navItemClass = ({ isActive }) =>
  `flex items-center gap-2 rounded-md px-2 py-2 transition-colors hover:text-white sm:px-3 ${
    isActive ? 'bg-white/10 text-white' : 'text-subtle'
  }`;

const Sidebar = () => {
  const { signOut } = useSession();

  return (
    <nav
      aria-label="Admin"
      className="flex items-center gap-1 border-line bg-secondary px-3 py-2 max-lg:border-b lg:sticky lg:top-0 lg:h-screen lg:w-52 lg:shrink-0 lg:flex-col lg:items-stretch lg:border-r lg:py-5"
    >
      <Link
        to="/"
        className="mr-auto px-1 text-lg font-bold sm:text-xl sm:tracking-wide lg:mr-0 lg:mb-6 lg:px-3 lg:text-2xl"
      >
        MovieMints
      </Link>
      <NavLink to="/" end className={navItemClass}>
        <AiOutlineHome aria-hidden className="max-sm:hidden" />
        <span>Home</span>
      </NavLink>
      <NavLink to="/movies" className={navItemClass}>
        <BiMoviePlay aria-hidden className="max-sm:hidden" />
        <span>Movies</span>
      </NavLink>
      <NavLink to="/actors" className={navItemClass}>
        <FaUserNinja aria-hidden className="max-sm:hidden" />
        <span>Actors</span>
      </NavLink>
      <button
        type="button"
        onClick={signOut}
        className="flex items-center gap-2 rounded-md px-3 py-2 text-subtle transition-colors hover:text-white lg:mt-auto"
      >
        <FiLogOut aria-hidden />
        <span className="max-sm:sr-only">Log out</span>
      </button>
    </nav>
  );
};

const Toolbar = () => {
  const [isAddingActor, setIsAddingActor] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get('title') ?? '';

  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <SearchForm
        key={title}
        label="Search movies"
        initialValue={title}
        onSearch={text =>
          navigate(`/search?${new URLSearchParams({ title: text })}`)
        }
        className="w-full sm:mr-auto sm:max-w-xs"
      />
      <ButtonLink to="/movies/new" className="max-sm:flex-1">
        <AiOutlinePlus aria-hidden />
        Add movie
      </ButtonLink>
      <Button
        variant="outline"
        onClick={() => setIsAddingActor(true)}
        className="max-sm:flex-1"
      >
        <AiOutlinePlus aria-hidden />
        Add actor
      </Button>
      {isAddingActor && <ActorModal onClose={() => setIsAddingActor(false)} />}
    </div>
  );
};

export const AdminLayout = () => (
  <div className="lg:flex">
    <Sidebar />
    <main className="mx-auto w-full max-w-screen-xl min-w-0 p-4 lg:p-6">
      <Toolbar />
      <Outlet />
      <ImageCredits />
    </main>
  </div>
);
