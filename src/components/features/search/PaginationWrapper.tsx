'use client';
import { useSearch } from '@/context/SearchContext';
import Pagination from './Pagination';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

function PaginationWrapper() {
  const pathname = usePathname();
  const params = useSearchParams();
  const paramPage = params.get('pageNumber');
  const currentPage =
    paramPage !== null && !Number.isNaN(Number(paramPage)) ? Number(paramPage) + 1 : 0;
  const [pageSize, setPageSize] = useState<number>(1);

  const { totalLawElements, totalPrecedentElements, totalElements, totalPages } = useSearch();

  // 카테고리별 페이지 수
  useEffect(() => {
    if (pathname === '/search/total') {
      setPageSize(totalPages);
    } else if (pathname === '/search/law') {
      setPageSize(Math.ceil(totalLawElements / 10));
    } else if (pathname === '/search/precedent') {
      setPageSize(Math.ceil(totalPrecedentElements / 10));
    }
  }, [pathname, totalLawElements, totalPrecedentElements, totalPages]);

  // 카테고리별 총 결과수
  const total =
    pathname === '/search/total'
      ? totalElements
      : pathname === '/search/law'
        ? totalLawElements
        : totalPrecedentElements;

  // console.log({ totalPages, pageSize });
  return (
    <div className="flex flex-col items-center pb-28 gap-2">
      <Pagination end={pageSize} currentPage={currentPage} />
      <p className="font-light text-xs sm:text-sm">검색 결과 : 총 {total ?? 0}건</p>
    </div>
  );
}

export default PaginationWrapper;
