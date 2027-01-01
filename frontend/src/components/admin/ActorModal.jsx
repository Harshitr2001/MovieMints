import { useState } from 'react';
import {
  useCreateActorMutation,
  useUpdateActorMutation,
} from '../../api/actors';
import { useAction } from '../../hooks/useAction';
import { GENDERS } from '../../utils/options';
import { Button } from '../Button';
import { SelectField, TextAreaField, TextField } from '../fields';
import { Modal } from '../Modal';
import { ImagePicker } from './ImagePicker';

/** Adds an actor, or changes the given one. */
export const ActorModal = ({ actor, onClose }) => {
  const [avatar, setAvatar] = useState(null);
  const [createActor, creating] = useCreateActorMutation();
  const [updateActor, updating] = useUpdateActorMutation();
  const run = useAction();

  const handleSubmit = async event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (avatar) data.append('avatar', avatar);

    const saved = actor
      ? await run(updateActor({ id: actor.id, data }), 'Actor updated.')
      : await run(createActor(data), 'Actor added.');
    if (saved) onClose();
  };

  return (
    <Modal title={actor ? 'Edit actor' : 'Add actor'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-4">
          <ImagePicker
            label="Choose a picture"
            file={avatar}
            currentUrl={actor?.avatar}
            onPick={setAvatar}
            className="size-32"
          />
          <div className="flex-1 space-y-4">
            <TextField
              label="Name"
              name="name"
              defaultValue={actor?.name}
              maxLength={100}
              required
            />
            <SelectField
              label="Gender"
              name="gender"
              options={GENDERS}
              defaultValue={actor?.gender ?? ''}
              required
            />
          </div>
        </div>
        <TextAreaField
          label="About"
          name="about"
          defaultValue={actor?.about}
          maxLength={2000}
          required
        />
        <Button
          type="submit"
          busy={creating.isLoading || updating.isLoading}
          className="w-full"
        >
          {actor ? 'Save actor' : 'Add actor'}
        </Button>
      </form>
    </Modal>
  );
};
