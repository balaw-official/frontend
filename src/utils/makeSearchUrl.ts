import { ReadonlyURLSearchParams } from 'next/navigation';

export default function makeSearchUrl(
  pathname: string,
  params: ReadonlyURLSearchParams | URLSearchParams,
  updates: Record<string, string | null>,
) {
  const newParams = new URLSearchParams(params.toString());

  Object.entries(updates).forEach(([k, v]) => {
    if (v === null || v === '') newParams.delete(k);
    else newParams.set(k, v);
  });

  return newParams.has('pageNumber')
    ? `${pathname}?${newParams.toString()}`
    : newParams.toString().length > 0
      ? `${pathname}?pageNumber=0&${newParams.toString()}`
      : `${pathname}?pageNumber=0`;
}
