import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { pokemonApi } from '../services/pokemon/api';
import { PaginationParams } from '../types/pokemon';
import { useDebounce } from './use-debounce';

export const usePokemonSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const limit = 20;

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const params: PaginationParams = useMemo(() => ({
    limit,
    offset: currentPage * limit,
    ...(debouncedSearchTerm && { search: debouncedSearchTerm }),
  }), [debouncedSearchTerm, currentPage, limit]);

  const {
    data: pokemonList,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['pokemon', params],
    queryFn: () => pokemonApi.getPokemonList(params),
    staleTime: 5 * 60 * 1000,
  });

  const totalPages = Math.ceil((pokemonList?.count || 0) / limit);

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(0, Math.min(page, totalPages - 1)));
  };

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const previousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const resetSearch = () => {
    setSearchTerm('');
    setCurrentPage(0);
  };

  return {
    searchTerm,
    setSearchTerm,
    currentPage,
    totalPages,
    pokemonList,
    isLoading,
    error,
    goToPage,
    nextPage,
    previousPage,
    resetSearch,
    refetch,
  };
};
