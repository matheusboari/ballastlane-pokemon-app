import {
  ActionIcon,
  Badge,
  Divider,
  Image,
  Progress,
  Text,
  Title,
} from "@mantine/core";
import { IconArrowLeft, IconRuler2, IconWeight } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import pokeballImage from "../assets/pokeball.svg";
import { pokemonApi } from "../services/pokemon/api";
import {
  getPokemonTypeColor,
  getPrimaryTypeColor,
} from "../utils/pokemonColors";
import { Tilt3D } from "./Tilt3D";

interface PokemonModalProps {
  pokemonId: number | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PokemonModal: React.FC<PokemonModalProps> = ({
  pokemonId,
  isOpen,
  onClose,
}) => {
  const {
    data: pokemon,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["pokemon", pokemonId],
    queryFn: () => pokemonApi.getPokemonById(pokemonId!),
    enabled: !!pokemonId && isOpen,
  });

  const primaryTypeColor = pokemon?.types?.[0]
    ? getPokemonTypeColor(pokemon.types[0])
    : "normal";

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-[1000] p-5 bg-black/50"
      onClick={onClose}
    >
      {pokemon && (
        <Tilt3D
          maxTilt={8}
          scale={1.02}
          speed={300}
          perspective={1000}
          className="rounded-2xl overflow-hidden max-w-[500px] w-full"
        >
          <div onClick={(e: React.MouseEvent) => e.stopPropagation()}>
            <div
              className="h-[300px] rounded-t-2xl relative"
              style={{
                backgroundColor: getPrimaryTypeColor(pokemon.types || []),
              }}
            >
              <div className="flex justify-between items-center p-6 relative z-20">
                <div className="absolute top-4 right-4 z-10">
                  <Image
                    src={pokeballImage}
                    alt="Pokeball background"
                    w={280}
                    h={280}
                  />
                </div>
                <ActionIcon
                  variant="transparent"
                  c="white"
                  size="lg"
                  onClick={onClose}
                >
                  <IconArrowLeft size={28} />
                </ActionIcon>
                <Title order={2} c="white" tt="capitalize" fw={700}>
                  {pokemon.name}
                </Title>

                <div className="flex flex-col items-center">
                  <Text c="white" size="lg" className="opacity-90 font-bold">
                    #{pokemon.id.toString().padStart(3, "0")}
                  </Text>
                </div>
              </div>
              <div className="flex justify-center mt-[100px] mb-0 z-[5] relative">
                <Image
                  src={pokemon.image}
                  alt={pokemon.name}
                  w={150}
                  h={150}
                  className="drop-shadow-xl"
                />
              </div>
            </div>

            <div className="p-8 pt-12 bg-white">
              <div className="flex justify-center mb-8">
                <div className="flex gap-2">
                  {pokemon.types?.map((type, index) => (
                    <Badge
                      key={index}
                      color={getPokemonTypeColor(type)}
                      variant="filled"
                      size="lg"
                      radius="xl"
                    >
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <Title order={3} ta="center" c={primaryTypeColor}>
                  About
                </Title>

                <div className="flex justify-around items-start py-4">
                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-1">
                      <IconWeight size={14} />
                      <Text fw={600} size="sm">
                        {pokemon.weight} kg
                      </Text>
                    </div>
                    <Text size="xs" c="dimmed">
                      Weight
                    </Text>
                  </div>

                  <Divider orientation="vertical" size="sm" h={60} />

                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-1">
                      <IconRuler2 size={14} />
                      <Text fw={600} size="sm">
                        {pokemon.height.toFixed(2)} m
                      </Text>
                    </div>
                    <Text size="xs" c="dimmed">
                      Height
                    </Text>
                  </div>

                  <Divider orientation="vertical" size="sm" h={60} />

                  <div className="flex flex-col items-center gap-1">
                    <div className="flex flex-col items-center gap-0.5">
                      <Text fw={600} size="sm" tt="capitalize">
                        {pokemon.abilities?.[0]?.name}
                      </Text>
                      {pokemon.abilities?.[1] && (
                        <Text fw={600} size="sm" tt="capitalize">
                          {pokemon.abilities[1].name}
                        </Text>
                      )}
                    </div>
                    <Text size="xs" c="dimmed">
                      Abilities
                    </Text>
                  </div>
                </div>

                {pokemon.description && (
                  <Text ta="center" size="sm" c="dimmed" className="px-4">
                    {pokemon.description}
                  </Text>
                )}

                {pokemon.baseStats && (
                  <div className="flex flex-col gap-4">
                    <Title order={3} ta="center" c={primaryTypeColor}>
                      Base Stats
                    </Title>

                    <div className="flex flex-col gap-1">
                      {[
                        { name: "HP", value: pokemon.baseStats.hp },
                        { name: "ATK", value: pokemon.baseStats.attack },
                        { name: "DEF", value: pokemon.baseStats.defense },
                        {
                          name: "SATK",
                          value: pokemon.baseStats.specialAttack,
                        },
                        {
                          name: "SDEF",
                          value: pokemon.baseStats.specialDefense,
                        },
                        { name: "SPD", value: pokemon.baseStats.speed },
                      ].map((stat, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <Text
                            size="xs"
                            fw={700}
                            c={primaryTypeColor}
                            className="w-[35px] text-right"
                          >
                            {stat.name}
                          </Text>
                          <Divider orientation="vertical" size="sm" h={16} />
                          <Text
                            size="xs"
                            c="dimmed"
                            className="w-[30px] text-right"
                          >
                            {stat.value.toString().padStart(3, "0")}
                          </Text>
                          <Progress
                            value={Math.min((stat.value / 150) * 100, 100)}
                            color={primaryTypeColor}
                            size="xs"
                            className="flex-1"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Tilt3D>
      )}

      {isLoading && (
        <Tilt3D
          maxTilt={0}
          scale={1}
          speed={300}
          perspective={1000}
          className="rounded-2xl overflow-hidden max-w-[500px] w-full"
        >
          <div className="h-[400px] bg-white rounded-2xl flex items-center justify-center">
            <Text>Loading...</Text>
          </div>
        </Tilt3D>
      )}

      {error && (
        <Tilt3D
          maxTilt={0}
          scale={1}
          speed={300}
          perspective={1000}
          className="rounded-2xl overflow-hidden max-w-[500px] w-full"
        >
          <div className="h-[400px] bg-white rounded-2xl flex items-center justify-center">
            <div className="flex flex-col items-center">
              <Text c="red" fw={600}>
                Error loading Pokémon details
              </Text>
            </div>
          </div>
        </Tilt3D>
      )}
    </div>
  );
};
