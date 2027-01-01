import { useId, useState } from 'react';
import { useSearchActorsQuery } from '../../api/actors';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { Avatar } from '../Avatar';
import { Label } from '../fields';

/** A search box for actor profiles. Arrow keys move, Enter picks and Escape clears. */
export const ActorPicker = ({ label, onPick }) => {
  const id = useId();
  const [text, setText] = useState('');
  const [active, setActive] = useState(0);
  const name = useDebouncedValue(text.trim());
  const query = useSearchActorsQuery(name, { skip: !name });
  const results = (text.trim() && query.currentData) || [];
  const isEmpty = text.trim() === name && query.currentData?.length === 0;

  const pick = actor => {
    setText('');
    setActive(0);
    onPick(actor);
  };

  const handleKeyDown = event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      if (results[active]) pick(results[active]);
    } else if (event.key === 'Escape') {
      setText('');
    } else if (results.length && event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((active + 1) % results.length);
    } else if (results.length && event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((active + results.length - 1) % results.length);
    }
  };

  return (
    <div className="relative">
      <Label htmlFor={id}>{label}</Label>
      <input
        id={id}
        role="combobox"
        aria-expanded={results.length > 0}
        aria-controls={`${id}-results`}
        aria-activedescendant={
          results.length ? `${id}-${results[active]?.id}` : undefined
        }
        autoComplete="off"
        placeholder="Type a name"
        value={text}
        onChange={event => {
          setText(event.target.value);
          setActive(0);
        }}
        onKeyDown={handleKeyDown}
        onBlur={() => setText('')}
        className="field"
      />
      <ul
        id={`${id}-results`}
        role="listbox"
        aria-label={label}
        hidden={results.length === 0}
        className="absolute inset-x-0 top-full z-10 mt-1 max-h-64 overflow-auto rounded-md border border-line bg-secondary p-1 shadow-xl"
      >
        {results.map((actor, index) => (
          <li
            key={actor.id}
            id={`${id}-${actor.id}`}
            role="option"
            aria-selected={index === active}
            // Mouse down comes before the input loses focus and closes the list.
            onMouseDown={event => {
              event.preventDefault();
              pick(actor);
            }}
            onMouseEnter={() => setActive(index)}
            className="flex cursor-pointer items-center gap-3 rounded-sm p-1.5 aria-selected:bg-white/10"
          >
            <Avatar
              name={actor.name}
              src={actor.avatar}
              className="w-10 rounded-sm"
            />
            {actor.name}
          </li>
        ))}
      </ul>
      {isEmpty && (
        <p className="mt-1 text-sm text-subtle">
          Nobody found. Use &quot;Add actor&quot; above to create the profile.
        </p>
      )}
    </div>
  );
};
