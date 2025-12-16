import CloseIcon from '@/assets/icons/close.svg';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

function ResetFilterButton() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  let canReset = false;
  const params = searchParams.toString();
  params.split('&').forEach((target) => {
    console.log(target);
    if (!target.includes('pageNumber')) canReset = true;
  });

  const url = `${pathname}?pageNumber=0`;

  return (
    <button
      title="필터 초기화"
      aria-label="필터 초기화"
      className="flex items-center justify-center size-7 rounded-full hover:bg-stone-50 dark:hover:bg-stone-900 transition-colors"
      onClick={() => {
        if (canReset) {
          router.push(url);
          canReset = false;
        }
      }}
    >
      <CloseIcon className="w-5 h-5 text-brand-accent scale-110" />
    </button>
  );
}
export default ResetFilterButton;
