import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { AdminLayout } from './components/AdminLayout';
import { PublicLayout } from './components/PublicLayout';
import { Loader } from './components/StateMessage';
import { Toast } from './components/Toast';
import { useSession } from './hooks/useSession';
import { ActorsPage } from './pages/admin/ActorsPage';
import { AdminSearchPage } from './pages/admin/AdminSearchPage';
import { DashboardPage } from './pages/admin/DashboardPage';
import { EditMoviePage } from './pages/admin/EditMoviePage';
import { MoviesPage } from './pages/admin/MoviesPage';
import { NewMoviePage } from './pages/admin/NewMoviePage';
import { ForgetPasswordPage } from './pages/auth/ForgetPasswordPage';
import { GuestOnly } from './pages/auth/GuestOnly';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { SignInPage } from './pages/auth/SignInPage';
import { SignUpPage } from './pages/auth/SignUpPage';
import { VerifyEmailPage } from './pages/auth/VerifyEmailPage';
import { HomePage } from './pages/HomePage';
import { MoviePage } from './pages/MoviePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { SearchPage } from './pages/SearchPage';

const sharedRoutes = (
  <>
    <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
    <Route path="/movie/:movieId" element={<MoviePage />} />
    <Route path="/movie/reviews/:movieId" element={<ReviewsPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </>
);

const AdminRoutes = () => (
  <Routes>
    <Route element={<AdminLayout />}>
      <Route index element={<DashboardPage />} />
      <Route path="/movies" element={<MoviesPage />} />
      <Route path="/movies/new" element={<NewMoviePage />} />
      <Route path="/movies/:movieId/edit" element={<EditMoviePage />} />
      <Route path="/actors" element={<ActorsPage />} />
      <Route path="/search" element={<AdminSearchPage />} />
      <Route path="/auth/signin" element={<GuestOnly />} />
      <Route path="/auth/*" element={<Navigate to="/" replace />} />
      {sharedRoutes}
    </Route>
  </Routes>
);

const PublicRoutes = () => (
  <Routes>
    <Route element={<PublicLayout />}>
      <Route index element={<HomePage />} />
      <Route path="/movie/search" element={<SearchPage />} />
      <Route element={<GuestOnly />}>
        <Route path="/auth/signin" element={<SignInPage />} />
        <Route path="/auth/signup" element={<SignUpPage />} />
      </Route>
      <Route path="/auth/verification" element={<VerifyEmailPage />} />
      <Route path="/auth/forget-password" element={<ForgetPasswordPage />} />
      {sharedRoutes}
    </Route>
  </Routes>
);

export const App = () => {
  const { isAdmin, isLoading } = useSession();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (isLoading) return <Loader className="min-h-screen" />;

  return (
    <>
      {isAdmin ? <AdminRoutes /> : <PublicRoutes />}
      <Toast />
    </>
  );
};
