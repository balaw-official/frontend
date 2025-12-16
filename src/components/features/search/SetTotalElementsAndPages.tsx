'use client';
import { useSearch } from '@/context/SearchContext';
import { useEffect } from 'react';

interface Props {
  lawTotalElements?: number;
  lawTotalPages?: number;
  precedentTotalElements?: number;
  precedentTotalPages?: number;
  totalElements?: number;
  totalPages?: number;
  category: string;
}

function SetTotalElementsAndPages({
  lawTotalElements,
  lawTotalPages,
  precedentTotalElements,
  precedentTotalPages,
  totalElements,
  totalPages,
  category,
}: Props) {
  const {
    setTotalLawElements,
    setTotalLawPages,
    setTotalPrecedentElements,
    setTotalPrecedentPages,
    setTotalElements,
    setTotalPages,
  } = useSearch();
  useEffect(() => {
    if (category === '법령') {
      setTotalLawElements(lawTotalElements ?? 0);
      setTotalLawPages(lawTotalPages ?? 0);
    }
    if (category === '판례') {
      setTotalPrecedentElements(precedentTotalElements ?? 0);
      setTotalPrecedentPages(precedentTotalPages ?? 0);
    }
    if (category === '통합') {
      setTotalElements(totalElements ?? 0);
      setTotalPages(totalPages ?? 0);
    }
  }, [
    category,
    lawTotalElements,
    lawTotalPages,
    precedentTotalElements,
    precedentTotalPages,
    totalElements,
    totalPages,
  ]);

  return '';
}
export default SetTotalElementsAndPages;
