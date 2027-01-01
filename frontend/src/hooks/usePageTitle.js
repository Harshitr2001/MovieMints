import { useEffect } from 'react';

const SITE = 'MovieMints';

export const usePageTitle = title => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : SITE;
  }, [title]);
};
