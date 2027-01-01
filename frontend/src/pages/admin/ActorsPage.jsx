import { useState } from 'react';
import { BsPencilSquare, BsTrash } from 'react-icons/bs';
import {
  useDeleteActorMutation,
  useGetActorsQuery,
  useSearchActorsQuery,
} from '../../api/actors';
import { ActorModal } from '../../components/admin/ActorModal';
import { Pager } from '../../components/admin/Pager';
import { Panel } from '../../components/admin/Panel';
import { Avatar } from '../../components/Avatar';
import { Button } from '../../components/Button';
import { ConfirmModal } from '../../components/ConfirmModal';
import { QueryState } from '../../components/StateMessage';
import { useAction } from '../../hooks/useAction';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { usePageTitle } from '../../hooks/usePageTitle';

const PAGE_SIZE = 12;

const ActorCard = ({ actor }) => {
  const [open, setOpen] = useState(null);
  const [deleteActor, { isLoading }] = useDeleteActorMutation();
  const run = useAction();
  const close = () => setOpen(null);

  const handleDelete = async () => {
    await run(deleteActor(actor.id), ({ message }) => message);
    close();
  };

  return (
    <li className="flex gap-3 rounded-md border border-line p-3">
      <Avatar
        name={actor.name}
        src={actor.avatar}
        className="size-20 rounded-md text-3xl"
      />
      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 font-semibold" title={actor.name}>
          {actor.name}
        </h3>
        <p className="line-clamp-2 text-sm text-subtle">{actor.about}</p>
      </div>
      <div className="-my-1 -mr-1 flex flex-col">
        <Button
          variant="icon"
          aria-label={`Edit ${actor.name}`}
          onClick={() => setOpen('edit')}
        >
          <BsPencilSquare />
        </Button>
        <Button
          variant="icon"
          aria-label={`Delete ${actor.name}`}
          onClick={() => setOpen('delete')}
        >
          <BsTrash />
        </Button>
      </div>
      {open === 'edit' && <ActorModal actor={actor} onClose={close} />}
      {open === 'delete' && (
        <ConfirmModal busy={isLoading} onConfirm={handleDelete} onClose={close}>
          This removes the profile of {actor.name} permanently.
        </ConfirmModal>
      )}
    </li>
  );
};

export const ActorsPage = () => {
  const [page, setPage] = useState(0);
  const [text, setText] = useState('');
  const name = useDebouncedValue(text.trim());
  const list = useGetActorsQuery({ pageNo: page, limit: PAGE_SIZE });
  const search = useSearchActorsQuery(name, { skip: !name });
  usePageTitle('Actors');

  const query = name ? search : list;
  const actors = (name ? search.data : list.data?.profiles) ?? [];

  return (
    <Panel title="Actors">
      <input
        type="search"
        aria-label="Search actors"
        placeholder="Search actors"
        value={text}
        maxLength={100}
        onChange={event => setText(event.target.value)}
        className="field mb-4 sm:max-w-xs"
      />
      <QueryState
        query={query}
        isEmpty={query.data && actors.length === 0}
        emptyText="Nobody was found."
      >
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {actors.map(actor => (
            <ActorCard key={actor.id} actor={actor} />
          ))}
        </ul>
      </QueryState>
      {!name && (
        <Pager
          page={page}
          pageSize={PAGE_SIZE}
          total={list.data?.total ?? 0}
          onChange={setPage}
        />
      )}
    </Panel>
  );
};
