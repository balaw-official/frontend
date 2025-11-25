import { Metadata } from 'next';

import { getTotalSearchResults } from '@/api/search/getTotalSearchResults';
import TotalSearchResults from '@/components/features/search/TotalSearchResults';

export const metadata: Metadata = {
  title: '바로 | 통합 검색',
  description: '바로 BaLaw 법령 판례 검색 페이지입니다',
};

type SearchParams = {
  search_query?: string;

  lawField?: string;
  ministry?: string;
  promulgationDateStart?: string;
  promulgationDateEnd?: string;
  enforcementDateStart?: string;
  enforcementDateEnd?: string;

  sentencingDateStart?: string;
  sentencingDateEnd?: string;

  pageNumber: number;
  pageSize: number;

  law?: string;
  precedent?: string;
};

async function Page({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const searchList = await searchParams;
  const {
    search_query,
    lawField,
    ministry,
    promulgationDateStart,
    promulgationDateEnd,
    enforcementDateStart,
    enforcementDateEnd,
    sentencingDateStart,
    sentencingDateEnd,
    pageNumber,
  } = searchList;
  const PAGE_SIZE = 5;

  const getData = async () => {
    const response = await getTotalSearchResults({
      lawName: search_query ?? null,
      lawField,
      ministry,
      promulgationDateStart,
      promulgationDateEnd,
      enforcementDateStart,
      enforcementDateEnd,
      sentencingDateStart,
      sentencingDateEnd,
      pageNumber: pageNumber ?? 0,
      pageSize: PAGE_SIZE,
    });
    // console.log('통합 법령 : ', response);
    return response;
  };

  const payload = await getData();

  console.log('통합 개수 : ', payload.lawPrecTotalElements);
  console.log('통합 페이지 수 : ', payload.laws.pageSize + payload.precedents.pageSize);

  if (!payload || (payload.laws.content.length === 0 && payload.precedents.content.length === 0)) {
    return (
      <>
        <div className="flex flex-col items-center justify-center py-20 px-8">
          <h1 className="text-2xl font-bold mb-3 text-center">검색 결과가 없습니다</h1>
          <p className="text-gray-500 text-center">입력하신 조건에 맞는 결과가 존재하지 않습니다</p>
        </div>
      </>
    );
  }

  return (
    <div>
      <TotalSearchResults laws={payload.laws.content} precedents={payload.precedents.content} />
    </div>
  );
}
export default Page;
