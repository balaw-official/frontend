import { LawResponse } from './law';
import { PrecedentResponse } from './precedent';

export type TotalResponse = {
  laws: LawResponse;
  precedents: PrecedentResponse;
  lawPrecTotalElements: number;
};

// export type TotalRequest = {

// };
