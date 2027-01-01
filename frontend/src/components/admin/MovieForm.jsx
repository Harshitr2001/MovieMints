import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { notified } from '../../store/notificationSlice';
import { LANGUAGES, STATUSES, TYPES } from '../../utils/options';
import { Button } from '../Button';
import { SelectField, TextAreaField, TextField } from '../fields';
import { ActorPicker } from './ActorPicker';
import { CastEditor } from './CastEditor';
import { Chip } from './Chip';
import { GenrePicker } from './GenrePicker';
import { ImagePicker } from './ImagePicker';
import { TagsInput } from './TagsInput';

const TEXT_FIELDS = [
  'title',
  'storyLine',
  'releaseDate',
  'type',
  'language',
  'status',
];

const emptyMovie = {
  title: '',
  storyLine: '',
  releaseDate: '',
  type: '',
  language: '',
  status: '',
  tags: [],
  genres: [],
  cast: [],
  writers: [],
  director: null,
};

const toFormValues = movie => ({
  ...movie,
  releaseDate: movie.releaseDate.slice(0, 10),
});

/** The browser checks the plain fields. These are the ones it cannot know about. */
const findMissing = ({ tags, genres, cast }) => {
  if (!genres.length) return 'Please choose at least one genre';
  if (!tags.length) return 'Please add at least one tag';
  if (!cast.length) return 'Please add at least one cast member';
  return null;
};

const toFormData = ({ tags, genres, cast, writers, director, ...values }) => {
  const data = new FormData();
  for (const name of TEXT_FIELDS) data.append(name, values[name]);
  data.append('tags', JSON.stringify(tags));
  data.append('genres', JSON.stringify(genres));
  data.append('writers', JSON.stringify(writers.map(({ id }) => id)));
  data.append(
    'cast',
    JSON.stringify(
      cast.map(({ profile, roleAs, leadActor }) => ({
        actor: profile.id,
        roleAs,
        leadActor,
      }))
    )
  );
  if (director) data.append('director', director.id);
  return data;
};

export const MovieForm = ({ movie, button, busy, onSubmit, children }) => {
  const [values, setValues] = useState(() =>
    movie ? toFormValues(movie) : emptyMovie
  );
  const [poster, setPoster] = useState(null);
  const dispatch = useDispatch();

  const set = name => value =>
    setValues(previous => ({ ...previous, [name]: value }));

  const bind = name => ({
    name,
    value: values[name],
    onChange: event => set(name)(event.target.value),
    required: true,
  });

  const addWriter = writer => {
    if (values.writers.some(({ id }) => id === writer.id)) {
      dispatch(notified('error', `${writer.name} is already a writer`));
    } else {
      set('writers')([...values.writers, writer]);
    }
  };

  const handleSubmit = event => {
    event.preventDefault();
    const missing = findMissing(values);
    if (missing) {
      dispatch(notified('error', missing));
      return;
    }
    const data = toFormData(values);
    if (poster) data.append('poster', poster);
    onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-6 rounded-lg border border-line bg-secondary p-4 sm:p-6 lg:grid-cols-[2fr_1fr]"
    >
      <div className="space-y-5">
        <TextField label="Title" maxLength={150} {...bind('title')} />
        <TextAreaField
          label="Story line"
          maxLength={5000}
          {...bind('storyLine')}
        />
        <TagsInput tags={values.tags} onChange={set('tags')} />
        <GenrePicker genres={values.genres} onChange={set('genres')} />
        {values.director ? (
          <div>
            <p className="mb-1.5 text-sm font-medium text-subtle">Director</p>
            <Chip onRemove={() => set('director')(null)}>
              {values.director.name}
            </Chip>
          </div>
        ) : (
          <ActorPicker label="Director" onPick={set('director')} />
        )}
        <div>
          <ActorPicker label="Writers" onPick={addWriter} />
          <div className="mt-2 flex flex-wrap gap-2">
            {values.writers.map(writer => (
              <Chip
                key={writer.id}
                onRemove={() =>
                  set('writers')(
                    values.writers.filter(other => other !== writer)
                  )
                }
              >
                {writer.name}
              </Chip>
            ))}
          </div>
        </div>
        <CastEditor cast={values.cast} onChange={set('cast')} />
      </div>
      <div className="space-y-5">
        {children}
        <div>
          <p className="mb-1.5 text-sm font-medium text-subtle">Poster</p>
          <ImagePicker
            label="Choose a wide poster, up to 5 MB"
            file={poster}
            currentUrl={movie?.poster}
            onPick={setPoster}
            className="aspect-video w-full"
          />
        </div>
        <SelectField label="Type" options={TYPES} {...bind('type')} />
        <SelectField
          label="Language"
          options={LANGUAGES}
          {...bind('language')}
        />
        <SelectField label="Status" options={STATUSES} {...bind('status')} />
        <TextField label="Release date" type="date" {...bind('releaseDate')} />
        <Button type="submit" busy={busy} className="w-full">
          {button}
        </Button>
      </div>
    </form>
  );
};
