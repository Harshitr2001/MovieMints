import { GENRES } from '../../utils/options';

export const GenrePicker = ({ genres, onChange }) => {
  const toggle = genre =>
    onChange(
      genres.includes(genre)
        ? genres.filter(other => other !== genre)
        : [...genres, genre]
    );

  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium text-subtle">
        Genres ({genres.length} chosen)
      </legend>
      <div className="flex flex-wrap gap-2">
        {GENRES.map(genre => (
          <button
            key={genre}
            type="button"
            aria-pressed={genres.includes(genre)}
            onClick={() => toggle(genre)}
            className="rounded-full border border-line px-3 py-1 text-sm text-subtle transition-colors hover:border-white hover:text-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-primary"
          >
            {genre}
          </button>
        ))}
      </div>
    </fieldset>
  );
};
