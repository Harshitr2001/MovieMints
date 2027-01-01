import { useState } from 'react';
import { AiOutlineCheckCircle, AiOutlineCloudUpload } from 'react-icons/ai';
import { useUploadTrailerMutation } from '../../api/movies';
import { useAction } from '../../hooks/useAction';

/** Uploads the video as soon as it is chosen and hands back the token for the movie form. */
export const TrailerUpload = ({ isUploaded, onUploaded }) => {
  const [fileName, setFileName] = useState('');
  const [progress, setProgress] = useState(0);
  const [uploadTrailer, { isLoading }] = useUploadTrailerMutation();
  const run = useAction();

  const upload = async file => {
    if (!file || isLoading) return;
    setFileName(file.name);
    setProgress(0);
    onUploaded(null);
    const result = await run(uploadTrailer({ file, onProgress: setProgress }));
    onUploaded(result?.trailer ?? null);
  };

  const handleDrop = event => {
    event.preventDefault();
    upload(event.dataTransfer.files[0]);
  };

  const Icon = isUploaded ? AiOutlineCheckCircle : AiOutlineCloudUpload;

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-subtle">Trailer</p>
      <label
        onDragOver={event => event.preventDefault()}
        onDrop={handleDrop}
        className="flex cursor-pointer flex-col items-center gap-2 rounded-md border border-dashed border-neutral-500 p-5 text-center text-sm text-subtle transition-colors hover:border-white hover:text-white has-focus-visible:outline-2 has-focus-visible:outline-star"
      >
        <input
          type="file"
          accept="video/mp4,video/webm"
          disabled={isLoading}
          onChange={event => {
            upload(event.target.files[0]);
            event.target.value = '';
          }}
          className="sr-only"
        />
        <Icon size={40} aria-hidden />
        {isUploaded ? (
          <span className="break-all text-white">{fileName} is uploaded</span>
        ) : (
          <span>Choose or drop an MP4 or WebM video, up to 100 MB</span>
        )}
      </label>
      {isLoading && (
        <div className="mt-3" role="status">
          <progress
            value={progress}
            max={100}
            aria-label="Trailer upload"
            className="h-2 w-full accent-star"
          />
          <p className="text-sm text-subtle">
            {progress < 100 ? `Uploading ${progress}%` : 'Processing'}
          </p>
        </div>
      )}
    </div>
  );
};
