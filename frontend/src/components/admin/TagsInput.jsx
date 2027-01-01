import { useId, useState } from 'react';
import { Label } from '../fields';
import { Chip } from './Chip';

export const TagsInput = ({ tags, onChange }) => {
  const id = useId();
  const [text, setText] = useState('');

  /** Pasted text can hold several tags with commas between them. */
  const addTags = () => {
    const typed = text.split(',').map(tag => tag.trim().toLowerCase());
    const added = new Set([...tags, ...typed.filter(Boolean)]);
    if (added.size > tags.length) onChange([...added]);
    setText('');
  };

  const handleKeyDown = event => {
    if (event.key === ',' || event.key === 'Enter') {
      event.preventDefault();
      addTags();
    } else if (event.key === 'Backspace' && !text) {
      onChange(tags.slice(0, -1));
    }
  };

  return (
    <div>
      <Label htmlFor={id}>Tags</Label>
      <div className="field flex flex-wrap items-center gap-2">
        {tags.map(tag => (
          <Chip
            key={tag}
            onRemove={() => onChange(tags.filter(other => other !== tag))}
          >
            {tag}
          </Chip>
        ))}
        <input
          id={id}
          value={text}
          onChange={event => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addTags}
          placeholder={tags.length ? '' : 'Press Enter after each tag'}
          className="min-w-32 flex-1 bg-transparent py-1 outline-none placeholder:text-neutral-500"
        />
      </div>
    </div>
  );
};
