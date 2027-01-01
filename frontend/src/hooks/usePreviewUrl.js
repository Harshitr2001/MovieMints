import { useEffect, useMemo } from 'react';

/** A temporary address for showing a file the user has just picked. */
export const usePreviewUrl = file => {
  const url = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);
  return url;
};
