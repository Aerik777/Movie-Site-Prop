'use client';

import { useMyList as useMyListContext } from '@/context/MyListContext';

export function useMyList() {
  return useMyListContext();
}
