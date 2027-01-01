import { AiFillStar } from 'react-icons/ai';

export const Rating = ({ value, className = '' }) =>
  value ? (
    <span className={`inline-flex items-center gap-1 text-star ${className}`}>
      <AiFillStar aria-hidden />
      <span>
        {value.toFixed(1)}
        <span className="sr-only"> out of 10</span>
      </span>
    </span>
  ) : (
    <span className={`text-subtle ${className}`}>No reviews</span>
  );
