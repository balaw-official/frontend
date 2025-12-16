import { LawResponse } from './law';
import { PrecedentResponse } from './precedent';

export type TotalResponse = {
  laws: LawResponse;
  precedents: PrecedentResponse;
  lawPrecTotalElements: number;
  lawPrecTotalPages: number;
};

export type TotalRequest = {
  keyword?: string | null;
  pageNumber: number;
  pageSize: number;
  includeLaws?: boolean;
  includePrecedents?: boolean;
  sentencingDateStart?: string; // 선고일자 시작
  sentencingDateEnd?: string; // 선고일자 끝
  lawName?: string | null;
  lawField?: string;
  ministry?: string;
  promulgationDateStart?: string;
  promulgationDateEnd?: string;
  enforcementDateStart?: string;
  enforcementDateEnd?: string;
};
