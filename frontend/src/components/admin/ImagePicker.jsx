import { useId } from 'react';
import { mediaUrl } from '../../api/client';
import { usePreviewUrl } from '../../hooks/usePreviewUrl';

/** Shows the picked file, or the picture that is already stored. */
export const ImagePicker = ({
  label,
  file,
  currentUrl,
  onPick,
  className = '',
}) => {
  const id = useId();
  const previewUrl = usePreviewUrl(file) ?? mediaUrl(currentUrl);

  const handleChange = event => {
    const [picked] = event.target.files;
    if (picked) onPick(picked);
  };

  return (
    <div>
      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleChange}
        className="peer sr-only"
      />
      <label
        htmlFor={id}
        className={`grid cursor-pointer place-items-center overflow-hidden rounded-md border border-dashed border-neutral-500 text-center text-sm text-subtle transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-star hover:border-white hover:text-white ${className}`}
      >
        {previewUrl ? (
          <>
            <img src={previewUrl} alt="" className="size-full object-cover" />
            <span className="sr-only">{label}</span>
          </>
        ) : (
          <span className="p-3">{label}</span>
        )}
      </label>
    </div>
  );
};
