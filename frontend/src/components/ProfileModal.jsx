import { useGetActorQuery } from '../api/actors';
import { Avatar } from './Avatar';
import { Modal } from './Modal';
import { QueryState } from './StateMessage';

export const ProfileModal = ({ profile, onClose }) => {
  const query = useGetActorQuery(profile.id);

  return (
    <Modal title={profile.name} onClose={onClose}>
      <QueryState query={query}>
        {query.data && (
          <div className="flex items-start gap-4">
            <Avatar
              name={query.data.name}
              src={query.data.avatar}
              className="w-28 rounded-full text-4xl"
            />
            <p className="whitespace-pre-line text-neutral-300">
              {query.data.about}
            </p>
          </div>
        )}
      </QueryState>
    </Modal>
  );
};
