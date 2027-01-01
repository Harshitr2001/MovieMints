import { useState } from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

const RATINGS = Array.from({ length: 10 }, (_, index) => index + 1);

/** Ten radio buttons drawn as stars, so they work with a mouse, touch and the keyboard. */
export const StarPicker = ({ value, onChange }) => {
  const [hovered, setHovered] = useState(0);
  const shown = hovered || value;

  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium text-subtle">
        Your rating{value ? `: ${value} out of 10` : ''}
      </legend>
      <div className="flex" onMouseLeave={() => setHovered(0)}>
        {RATINGS.map(rating => {
          const Star = rating <= shown ? AiFillStar : AiOutlineStar;
          return (
            <label
              key={rating}
              onMouseEnter={() => setHovered(rating)}
              className="cursor-pointer rounded-sm text-3xl text-star has-focus-visible:outline-2 has-focus-visible:outline-white max-sm:text-[1.7rem]"
            >
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={rating === value}
                onChange={() => onChange(rating)}
                className="sr-only"
              />
              <Star aria-hidden />
              <span className="sr-only">{rating}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};
