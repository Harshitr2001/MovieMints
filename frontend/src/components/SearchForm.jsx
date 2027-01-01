import { useState } from 'react';
import { AiOutlineSearch } from 'react-icons/ai';

/** Give it a key that changes with initialValue to reset what is typed. */
export const SearchForm = ({
  label,
  initialValue = '',
  className = '',
  onSearch,
}) => {
  const [text, setText] = useState(initialValue);

  const handleSubmit = event => {
    event.preventDefault();
    if (text.trim()) onSearch(text.trim());
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`relative ${className}`}
    >
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        value={text}
        maxLength={100}
        onChange={event => setText(event.target.value)}
        className="field pr-10"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute inset-y-0 right-0 grid w-10 place-items-center text-lg text-subtle hover:text-white"
      >
        <AiOutlineSearch />
      </button>
    </form>
  );
};
