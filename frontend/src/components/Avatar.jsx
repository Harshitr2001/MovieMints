import { mediaUrl } from '../api/client';

/** Shows the picture, or the first letter of the name when there is none. */
export const Avatar = ({ name, src, className = '' }) => {
  const shape = `aspect-square shrink-0 object-cover ${className}`;
  return src ? (
    <img src={mediaUrl(src)} alt="" className={shape} />
  ) : (
    <span
      aria-hidden
      className={`grid place-items-center bg-neutral-600 font-semibold text-white ${shape}`}
    >
      {name?.[0]?.toUpperCase()}
    </span>
  );
};
