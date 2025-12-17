import CloseIcon from '@/assets/icons/close.svg';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

function ResetFilterButton() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const paramsSize = searchParams.size;
  // 키워드 검색과 페이지네이션만 한 경우는 초기화 못하게
  const noReset =
    searchParams.has('search_query') && searchParams.has('pageNumber') && paramsSize === 2;
  const keyword = searchParams.get('search_query');

  const url = keyword
    ? `${pathname}?search_query=${keyword}&pageNumber=0`
    : `${pathname}?pageNumber=0`;

  return (
    <button
      title="필터 초기화"
      aria-label="필터 초기화"
      className="flex items-center justify-center size-7 rounded-full hover:bg-stone-50 dark:hover:bg-stone-900 transition-colors"
      onClick={() => {
        if (!noReset && paramsSize > 1) {
          router.push(url);
        }
      }}
    >
      <CloseIcon className="w-5 h-5 text-brand-accent scale-110" />
    </button>
  );
}
export default ResetFilterButton;
