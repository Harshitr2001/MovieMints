import { ButtonLink } from '../components/Button';
import { StateMessage } from '../components/StateMessage';
import { usePageTitle } from '../hooks/usePageTitle';

export const NotFoundPage = () => {
  usePageTitle('Page not found');

  return (
    <StateMessage title="Page not found">
      <ButtonLink to="/">Go to the home page</ButtonLink>
    </StateMessage>
  );
};
