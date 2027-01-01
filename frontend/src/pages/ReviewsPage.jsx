import { useState } from 'react';
import { BsPencilSquare, BsTrash } from 'react-icons/bs';
import { Link, useParams } from 'react-router';
import { useDeleteReviewMutation, useGetReviewsQuery } from '../api/reviews';
import { Avatar } from '../components/Avatar';
import { Button } from '../components/Button';
import { ConfirmModal } from '../components/ConfirmModal';
import { Rating } from '../components/Rating';
import { ReviewModal } from '../components/ReviewModal';
import { QueryState } from '../components/StateMessage';
import { useAction } from '../hooks/useAction';
import { usePageTitle } from '../hooks/usePageTitle';
import { useSession } from '../hooks/useSession';

const OwnReviewActions = ({ review }) => {
  const [open, setOpen] = useState(null);
  const [deleteReview, { isLoading }] = useDeleteReviewMutation();
  const run = useAction();
  const close = () => setOpen(null);

  const handleDelete = async () => {
    await run(deleteReview(review.id), ({ message }) => message);
    close();
  };

  return (
    <div className="ml-auto flex">
      <Button
        variant="icon"
        aria-label="Edit your review"
        onClick={() => setOpen('edit')}
      >
        <BsPencilSquare />
      </Button>
      <Button
        variant="icon"
        aria-label="Delete your review"
        onClick={() => setOpen('delete')}
      >
        <BsTrash />
      </Button>
      {open === 'edit' && <ReviewModal review={review} onClose={close} />}
      {open === 'delete' && (
        <ConfirmModal busy={isLoading} onConfirm={handleDelete} onClose={close}>
          This removes your review permanently.
        </ConfirmModal>
      )}
    </div>
  );
};

const ReviewCard = ({ review, isOwn }) => (
  <li className="flex gap-4 rounded-lg border border-line bg-secondary p-4">
    <Avatar
      name={review.owner.name}
      className="w-12 self-start rounded-full text-xl"
    />
    <div className="min-w-0">
      <h2 className="font-semibold">
        {review.owner.name}
        {isOwn && <span className="font-normal text-subtle"> (you)</span>}
      </h2>
      <Rating value={review.rating} />
      <p className="mt-1 break-words whitespace-pre-line text-neutral-300">
        {review.content}
      </p>
    </div>
    {isOwn && <OwnReviewActions review={review} />}
  </li>
);

export const ReviewsPage = () => {
  const { movieId } = useParams();
  const { user } = useSession();
  const query = useGetReviewsQuery(movieId);
  const [onlyMine, setOnlyMine] = useState(false);
  const movie = query.currentData;
  usePageTitle(movie && `Reviews of ${movie.title}`);

  const isOwn = review => review.owner.id === user?.id;
  const reviews = movie?.reviews ?? [];
  const canFilter = reviews.some(isOwn);
  const shown = onlyMine && canFilter ? reviews.filter(isOwn) : reviews;

  return (
    <div className="mx-auto max-w-3xl">
      <QueryState query={query}>
        {movie && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-semibold">
              <span className="font-normal text-subtle">Reviews for: </span>
              <Link to={`/movie/${movie.id}`} className="hover:underline">
                {movie.title}
              </Link>
            </h1>
            {canFilter && (
              <Button
                variant="outline"
                onClick={() => setOnlyMine(value => !value)}
              >
                {onlyMine ? 'View all' : 'Find my review'}
              </Button>
            )}
          </div>
        )}
        {shown.length === 0 ? (
          <p className="py-16 text-center text-lg text-subtle">
            No reviews yet.
          </p>
        ) : (
          <ul className="space-y-3">
            {shown.map(review => (
              <ReviewCard
                key={review.id}
                review={review}
                isOwn={isOwn(review)}
              />
            ))}
          </ul>
        )}
      </QueryState>
    </div>
  );
};
