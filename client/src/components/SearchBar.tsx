import { ActionIcon, TextInput } from "@mantine/core";
import { IconSearch, IconX } from "@tabler/icons-react";
import React from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = "Search Pokémon...",
  className = "",
}) => {
  const handleClear = () => {
    onChange("");
  };

  return (
    <TextInput
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      leftSection={<IconSearch size={16} />}
      rightSection={
        value ? (
          <ActionIcon
            variant="subtle"
            color="gray"
            onClick={handleClear}
            aria-label="Clear search"
          >
            <IconX size={16} />
          </ActionIcon>
        ) : null
      }
      size="md"
      radius="md"
      className={`w-full sm:w-[400px] ${className}`}
    />
  );
};
