import { BiMoviePlay } from 'react-icons/bi';

export const Poster = ({ src, className = '', ...props }) =>
  src ? (
    <img
      src={src}
      alt=""
      className={`aspect-video w-full object-cover ${className}`}
      {...props}
    />
  ) : (
    <div
      className={`grid aspect-video w-full place-items-center bg-secondary text-4xl text-subtle ${className}`}
    >
      <BiMoviePlay aria-hidden />
    </div>
  );
