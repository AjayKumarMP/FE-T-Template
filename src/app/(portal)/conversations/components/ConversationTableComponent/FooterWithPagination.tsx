import { Pagination } from '@/components/Pagination';
import { CardFooter } from '@/components/ui/card';

interface FooterWithPaginationProps {
  totalCount: number;
  currentPage: number;
  perPage: number;
  setPage: (page: number) => void;
}

export const FooterWithPagination = ({
  totalCount,
  currentPage,
  perPage,
  setPage,
}: FooterWithPaginationProps) => {
  return (
    <CardFooter className="flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
      <div className="text-xs text-muted-foreground">
        Showing{' '}
        <strong>
          {(currentPage - 1) * perPage + 1} -{' '}
          {Math.min(totalCount, (currentPage - 1) * perPage + perPage)}
        </strong>{' '}
        of <strong>{totalCount}</strong> conversations
      </div>
      <div>
        <Pagination
          total={totalCount || 0}
          currentPage={currentPage}
          perPage={perPage}
          onPageChange={setPage}
        />
      </div>
    </CardFooter>
  );
};
