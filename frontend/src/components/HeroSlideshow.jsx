import { useEffect, useState } from 'react';
import { AiOutlineDoubleLeft, AiOutlineDoubleRight } from 'react-icons/ai';
import { Link } from 'react-router';
import { mediaUrl } from '../api/client';
import { getSmallPoster } from '../utils/format';
import { Poster } from './Poster';

const SLIDE_TIME = 5000;
const UP_NEXT_COUNT = 3;

const prefersStillPage = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ArrowButton = ({ label, onClick, className, children }) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className={`absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-md border border-white/40 bg-primary/70 text-xl transition-colors hover:bg-primary ${className}`}
  >
    {children}
  </button>
);

export const HeroSlideshow = ({ movies }) => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const count = movies.length;

  const move = step => setCurrent(index => (index + step + count) % count);

  // The current slide is a dependency, so using an arrow also restarts the wait.
  useEffect(() => {
    if (isPaused || count < 2 || prefersStillPage()) return;
    const timer = setInterval(() => {
      if (!document.hidden) setCurrent(index => (index + 1) % count);
    }, SLIDE_TIME);
    return () => clearInterval(timer);
  }, [isPaused, count, current]);

  const upNext = Array.from(
    { length: Math.min(UP_NEXT_COUNT, count - 1) },
    (_, index) => movies[(current + index + 1) % count]
  );

  return (
    <section
      aria-label="Latest uploads"
      className="grid gap-4 lg:grid-cols-[4fr_1fr]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="relative overflow-hidden rounded-lg">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {movies.map((movie, index) => (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              inert={index !== current}
              className="relative w-full shrink-0"
            >
              <Poster src={mediaUrl(movie.poster)} />
              <div className="absolute inset-0 flex items-end bg-linear-to-t from-primary via-primary/10 to-transparent p-4 sm:p-6">
                <h2 className="text-2xl font-semibold sm:text-4xl">
                  {movie.title}
                </h2>
              </div>
            </Link>
          ))}
        </div>
        {count > 1 && (
          <>
            <ArrowButton
              label="Previous movie"
              onClick={() => move(-1)}
              className="left-3"
            >
              <AiOutlineDoubleLeft />
            </ArrowButton>
            <ArrowButton
              label="Next movie"
              onClick={() => move(1)}
              className="right-3"
            >
              <AiOutlineDoubleRight />
            </ArrowButton>
          </>
        )}
      </div>
      {upNext.length > 0 && (
        <div className="hidden lg:block">
          <h2 className="mb-3 text-xl font-semibold">Up Next</h2>
          <div className="space-y-3">
            {upNext.map(movie => (
              <Link
                key={movie.id}
                to={`/movie/${movie.id}`}
                className="group block"
              >
                <Poster src={getSmallPoster(movie)} className="rounded-md" />
                <p className="mt-1 truncate text-sm text-subtle group-hover:text-white">
                  {movie.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
