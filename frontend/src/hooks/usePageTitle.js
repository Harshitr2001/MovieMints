import { useEffect } from 'react';

const SITE = 'BMDB | MovieMints';

export const usePageTitle = title => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : SITE;
  }, [title]);
};
