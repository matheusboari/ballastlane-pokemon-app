import React from "react";
import { Pagination as MantinePagination } from "@mantine/core";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className = "",
}) => {
  if (totalPages <= 1) return null;

  const handlePageChange = (page: number) => {
    onPageChange(page - 1);
  };

  return (
    <MantinePagination
      total={totalPages}
      value={currentPage + 1}
      onChange={handlePageChange}
      color="red"
      size="md"
      radius="md"
      withEdges
      className={className}
    />
  );
};
