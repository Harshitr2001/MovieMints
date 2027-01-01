import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { useCreateMovieMutation } from '../../api/movies';
import { MovieForm } from '../../components/admin/MovieForm';
import { TrailerUpload } from '../../components/admin/TrailerUpload';
import { useAction } from '../../hooks/useAction';
import { usePageTitle } from '../../hooks/usePageTitle';
import { notified } from '../../store/notificationSlice';

export const NewMoviePage = () => {
  const [trailer, setTrailer] = useState(null);
  const [createMovie, { isLoading }] = useCreateMovieMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const run = useAction();
  usePageTitle('Add movie');

  const handleSubmit = async data => {
    if (!trailer) {
      dispatch(notified('error', 'Please upload a trailer first'));
      return;
    }
    data.append('trailer', trailer);
    const created = await run(createMovie(data), ({ message }) => message);
    if (created) navigate('/movies');
  };

  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">Add movie</h1>
      <MovieForm button="Add movie" busy={isLoading} onSubmit={handleSubmit}>
        <TrailerUpload isUploaded={Boolean(trailer)} onUploaded={setTrailer} />
      </MovieForm>
    </>
  );
};
