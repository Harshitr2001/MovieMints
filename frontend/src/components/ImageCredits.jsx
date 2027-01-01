import { useGetImageCreditsQuery } from '../api/movies';
import tmdbLogo from '../assets/tmdb-logo.svg';

/** The logo and the wording of the notice are required by the TMDB API terms. */
export const ImageCredits = () => {
  const { data } = useGetImageCreditsQuery();
  if (!data?.tmdb) return null;

  return (
    <section
      aria-labelledby="credits"
      className="mx-auto mt-10 max-w-screen-xl border-t border-line px-4 py-6 text-sm text-subtle"
    >
      <h2 id="credits" className="font-semibold text-white">
        Credits
      </h2>
      <p className="mt-2">
        Movie pictures and photos of people come from{' '}
        <a
          href="https://www.themoviedb.org"
          className="underline underline-offset-4 hover:text-white"
        >
          TMDB
        </a>
        . This website uses TMDB and the TMDB APIs but is not endorsed,
        certified, or otherwise approved by TMDB.
      </p>
      <img src={tmdbLogo} alt="TMDB" className="mt-3 h-3" />
    </section>
  );
};
