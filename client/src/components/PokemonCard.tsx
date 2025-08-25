import React from "react";
import { Card, Image, Text, Stack, Center } from "@mantine/core";
import { PokemonListItem } from "../types/pokemon";

interface PokemonCardProps {
  pokemon: PokemonListItem;
  onClick: (pokemon: PokemonListItem) => void;
}

export const PokemonCard: React.FC<PokemonCardProps> = ({
  pokemon,
  onClick,
}) => {
  return (
    <Card
      shadow="sm"
      padding="md"
      radius="xl"
      withBorder
      onClick={() => onClick(pokemon)}
      tabIndex={0}
      role="button"
      aria-label={`View details of ${pokemon.name}`}
      className="cursor-pointer transition-transform duration-200 ease-in-out relative bg-gray-50 min-h-[180px] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
    >
      <Text size="xs" c="dimmed" fw={600} className="absolute top-3 right-4">
        #{pokemon.id.toString().padStart(3, "0")}
      </Text>

      <Stack align="center" gap="xs" className="pt-8">
        <Center className="mb-1">
          <Image
            src={pokemon.image}
            alt={pokemon.name}
            w={80}
            h={80}
            fit="contain"
          />
        </Center>

        <Text
          size="sm"
          fw={600}
          ta="center"
          tt="capitalize"
          className="text-gray-900 mt-2"
        >
          {pokemon.name}
        </Text>
      </Stack>
    </Card>
  );
};
