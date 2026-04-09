import { ErrorComponent, ErrorORBComponent } from '../ErrorComponent';
import { Loader } from '../Loader';

export const UsageWrapper = ({
  children,
  isLoading,
  isError,
  showORBLink,
}: {
  children: React.ReactNode;
  isLoading: boolean;
  isError: boolean;
  showORBLink?: boolean;
}) => {
  if (isLoading) return <Loader />;
  if (isError && showORBLink) return <ErrorORBComponent />;
  if (isError && !showORBLink) return <ErrorComponent />;

  return <>{children}</>;
};
