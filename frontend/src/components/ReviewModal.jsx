import { useState } from 'react';
import { useAddReviewMutation, useUpdateReviewMutation } from '../api/reviews';
import { useAction } from '../hooks/useAction';
import { Button } from './Button';
import { TextAreaField } from './fields';
import { Modal } from './Modal';
import { StarPicker } from './StarPicker';

/** Adds a review to a movie, or changes the given review. */
export const ReviewModal = ({ movieId, review, onClose }) => {
  const [rating, setRating] = useState(review?.rating ?? 0);
  const [content, setContent] = useState(review?.content ?? '');
  const [addReview, adding] = useAddReviewMutation();
  const [updateReview, updating] = useUpdateReviewMutation();
  const run = useAction();

  const handleSubmit = async event => {
    event.preventDefault();
    const saved = await run(
      review
        ? updateReview({ id: review.id, rating, content })
        : addReview({ movieId, rating, content }),
      ({ message }) => message
    );
    if (saved) onClose();
  };

  return (
    <Modal
      title={review ? 'Edit your review' : 'Rate this movie'}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <StarPicker value={rating} onChange={setRating} />
        <TextAreaField
          label="Review (optional)"
          value={content}
          maxLength={2000}
          onChange={event => setContent(event.target.value)}
        />
        <Button
          type="submit"
          disabled={!rating}
          busy={adding.isLoading || updating.isLoading}
          className="w-full"
        >
          {review ? 'Save review' : 'Rate this movie'}
        </Button>
      </form>
    </Modal>
  );
};
