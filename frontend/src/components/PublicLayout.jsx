import { Link, Outlet, useLocation } from 'react-router';
import { useSession } from '../hooks/useSession';
import { Header } from './Header';
import { ImageCredits } from './ImageCredits';

const VERIFICATION_PAGE = '/auth/verification';

const VerifyBanner = () => {
  const { user } = useSession();
  const { pathname } = useLocation();

  if (!user || user.isVerified || pathname === VERIFICATION_PAGE) return null;

  return (
    <p className="bg-star px-4 py-2 text-center text-primary">
      Verify your email to rate and review movies.{' '}
      <Link to={VERIFICATION_PAGE} className="font-semibold underline">
        Verify now
      </Link>
    </p>
  );
};

export const PublicLayout = () => (
  <>
    <Header />
    <VerifyBanner />
    <main className="mx-auto max-w-screen-xl px-4 py-6">
      <Outlet />
    </main>
    <ImageCredits />
  </>
);
