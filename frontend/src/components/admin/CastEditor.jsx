import { useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { Avatar } from '../Avatar';
import { Button } from '../Button';
import { TextField } from '../fields';
import { ActorPicker } from './ActorPicker';
import { Chip } from './Chip';

const emptyMember = { profile: null, roleAs: '', leadActor: false };

const CastMember = ({ member, onRemove }) => (
  <li className="flex items-center gap-3 rounded-md border border-line p-2">
    <Avatar
      name={member.profile.name}
      src={member.profile.avatar}
      className="w-10 rounded-sm"
    />
    <p className="min-w-0 flex-1">
      <span className="font-medium">{member.profile.name}</span>
      <span className="text-subtle">
        {' '}
        as {member.roleAs}
        {member.leadActor && ', lead'}
      </span>
    </p>
    <Button
      variant="icon"
      aria-label={`Remove ${member.profile.name}`}
      onClick={onRemove}
    >
      <AiOutlineClose />
    </Button>
  </li>
);

export const CastEditor = ({ cast, onChange }) => {
  const [member, setMember] = useState(emptyMember);
  const { profile, roleAs, leadActor } = member;

  const addMember = () => {
    onChange([
      ...cast,
      { ...member, roleAs: roleAs.trim(), id: crypto.randomUUID() },
    ]);
    setMember(emptyMember);
  };

  const handleRoleKeyDown = event => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    if (profile && roleAs.trim()) addMember();
  };

  return (
    <fieldset className="space-y-3 rounded-md border border-line p-4">
      <legend className="px-1 text-sm font-medium text-subtle">
        Cast ({cast.length})
      </legend>
      {cast.length > 0 && (
        <ul className="space-y-2">
          {cast.map(added => (
            <CastMember
              key={added.id}
              member={added}
              onRemove={() => onChange(cast.filter(other => other !== added))}
            />
          ))}
        </ul>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {profile ? (
          <div>
            <p className="mb-1.5 text-sm font-medium text-subtle">Actor</p>
            <Chip onRemove={() => setMember({ ...member, profile: null })}>
              {profile.name}
            </Chip>
          </div>
        ) : (
          <ActorPicker
            label="Actor"
            onPick={picked => setMember({ ...member, profile: picked })}
          />
        )}
        <TextField
          label="Role"
          placeholder="Name of the character"
          value={roleAs}
          onChange={event =>
            setMember({ ...member, roleAs: event.target.value })
          }
          onKeyDown={handleRoleKeyDown}
        />
      </div>
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-subtle">
          <input
            type="checkbox"
            checked={leadActor}
            onChange={event =>
              setMember({ ...member, leadActor: event.target.checked })
            }
            className="size-4 accent-star"
          />
          Lead actor
        </label>
        <Button
          variant="outline"
          disabled={!profile || !roleAs.trim()}
          onClick={addMember}
        >
          Add to cast
        </Button>
      </div>
    </fieldset>
  );
};
