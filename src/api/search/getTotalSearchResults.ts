// import { TotalRequest, TotalResponse } from '@/types/total';
import { TotalResponse } from '@/types/total';

// export const getTotalSearchResults = async (body: TotalRequest) => {
export const getTotalSearchResults = async (body: unknown) => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/totalSearch/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    console.log({ response });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return (await response.json()) as TotalResponse;
  } catch (error) {
    console.error('통합 검색결과 패치에러: ', error);
    throw error;
  }
};
