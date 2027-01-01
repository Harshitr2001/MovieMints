import { mediaUrl } from '../api/client';

export const formatReviewCount = (count = 0) => {
  const shown = count > 999 ? `${(count / 1000).toFixed(1)}k` : count;
  return `${shown} ${count === 1 ? 'review' : 'reviews'}`;
};

/** Release dates are stored at midnight UTC, so they are read in UTC to keep the day. */
export const formatDate = date =>
  new Date(date).toLocaleDateString('en-IN', {
    dateStyle: 'long',
    timeZone: 'UTC',
  });

/** Prefers the medium copy made by Cloudinary or TMDB over the full poster. */
export const getSmallPoster = ({ poster, responsivePosters = [] }) =>
  mediaUrl(
    responsivePosters.length > 2
      ? responsivePosters[1]
      : (responsivePosters[0] ?? poster)
  );
