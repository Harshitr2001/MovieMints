import { mediaUrl } from '../api/client';

const COLORS = [
  'bg-[#3e5c67]',
  'bg-[#8a5147]',
  'bg-[#5e6b4a]',
  'bg-[#6c4f70]',
  'bg-[#8c6230]',
  'bg-[#455a86]',
];

const getInitials = name => {
  const words = name.split(/\s+/).filter(word => /^\p{L}/u.test(word));
  return [words[0], words.length > 1 && words.at(-1)]
    .map(word => word?.[0] ?? '')
    .join('')
    .toUpperCase();
};

const getColor = name => {
  const sum = [...name].reduce((total, char) => total + char.codePointAt(0), 0);
  return COLORS[sum % COLORS.length];
};

/** Shows the top of the picture, where the face is in a portrait, or the initials of the name when there is none. */
export const Avatar = ({ name, src, className = '' }) => {
  const shape = `aspect-square shrink-0 object-cover object-top ${className}`;
  return src ? (
    <img src={mediaUrl(src)} alt="" className={shape} />
  ) : (
    <span
      aria-hidden
      className={`grid place-items-center font-semibold text-white ${getColor(name)} ${shape}`}
    >
      {getInitials(name)}
    </span>
  );
};
