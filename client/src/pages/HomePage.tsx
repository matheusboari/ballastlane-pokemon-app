import {
  AppShell,
  Avatar,
  Button,
  Container,
  Grid,
  Loader,
  Menu,
  Text,
  Title,
} from "@mantine/core";
import { IconLogout } from "@tabler/icons-react";
import React, { useState } from "react";
import { Pagination } from "../components/Pagination";
import { PokemonCard } from "../components/PokemonCard";
import { PokemonModal } from "../components/PokemonModal";
import { SearchBar } from "../components/SearchBar";
import { usePokemonSearch } from "../hooks/use-pokemon-search";
import { useAuthStore } from "../stores/auth-store";
import { PokemonListItem } from "../types/pokemon";

export const HomePage: React.FC = () => {
  const { logout, user } = useAuthStore();
  const [selectedPokemon, setSelectedPokemon] =
    useState<PokemonListItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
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
  } = usePokemonSearch();

  const handlePokemonClick = (pokemon: PokemonListItem) => {
    setSelectedPokemon(pokemon);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPokemon(null);
  };

  const handleLogout = () => {
    logout();
  };

  const getUserInitial = () => {
    return user?.username?.charAt(0).toUpperCase() || "U";
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Title order={2} c="red">
            Error loading Pokémon
          </Title>
          <Button onClick={() => window.location.reload()} color="red">
            Try again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <AppShell header={{ height: 64 }} className="bg-gray-50">
      <AppShell.Header bg="red.6" className="p-4">
        <Container size="xl">
          <div className="flex justify-between items-center h-full">
            <div className="flex items-center gap-3">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.8572 12C14.8572 13.578 13.578 14.8571 12.0001 14.8571C10.4221 14.8571 9.14292 13.578 9.14292 12C9.14292 10.422 10.4221 9.14286 12.0001 9.14286C13.578 9.14286 14.8572 10.422 14.8572 12Z"
                  fill="white"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12.0001 24C18.0454 24 23.0467 19.5296 23.8785 13.7143H16.8503C16.1443 15.7118 14.2393 17.1429 12.0001 17.1429C9.76083 17.1429 7.85584 15.7118 7.14984 13.7143H0.121582C0.953404 19.5296 5.95468 24 12.0001 24ZM7.14984 10.2857H0.121582C0.953404 4.47035 5.95468 0 12.0001 0C18.0454 0 23.0467 4.47035 23.8785 10.2857H16.8503C16.1443 8.28824 14.2393 6.85714 12.0001 6.85714C9.76083 6.85714 7.85584 8.28824 7.14984 10.2857ZM14.8572 12C14.8572 13.578 13.578 14.8571 12.0001 14.8571C10.4221 14.8571 9.14292 13.578 9.14292 12C9.14292 10.422 10.4221 9.14286 12.0001 9.14286C13.578 9.14286 14.8572 10.422 14.8572 12Z"
                  fill="white"
                />
              </svg>
              <Title order={2} c="white">
                Pokémon App
              </Title>
            </div>

            <Menu shadow="md" width={200}>
              <Menu.Target>
                <Avatar
                  color="white"
                  radius="xl"
                  className="cursor-pointer text-red-600"
                >
                  {getUserInitial()}
                </Avatar>
              </Menu.Target>

              <Menu.Dropdown>
                <Menu.Label>
                  <Text size="xs" c="dimmed">
                    Signed in as
                  </Text>
                  <Text size="sm" fw={500}>
                    {user?.username}
                  </Text>
                </Menu.Label>
                <Menu.Divider />
                <Menu.Item
                  leftSection={<IconLogout size={14} />}
                  onClick={handleLogout}
                >
                  Logout
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </div>
        </Container>
      </AppShell.Header>

      <AppShell.Main>
        <Container size="xl" className="py-8">
          <div className="flex flex-col gap-8">
            <div className="flex justify-center">
              <SearchBar
                value={searchTerm}
                onChange={setSearchTerm}
                placeholder="Search Pokémon by name..."
              />
            </div>

            {isLoading && (
              <div className="flex justify-center py-8">
                <Loader color="red" size="lg" />
              </div>
            )}

            {!isLoading && pokemonList && (
              <div className="flex flex-col gap-8">
                <Grid>
                  {pokemonList.results.map((pokemon) => (
                    <Grid.Col
                      key={pokemon.id}
                      span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 2.4 }}
                    >
                      <PokemonCard
                        pokemon={pokemon}
                        onClick={handlePokemonClick}
                      />
                    </Grid.Col>
                  ))}
                </Grid>

                {pokemonList.results.length === 0 && (
                  <div className="flex justify-center py-8">
                    <div className="flex flex-col items-center gap-2">
                      <Text size="lg" c="dimmed">
                        No Pokémon found.
                      </Text>
                      {searchTerm && (
                        <Text size="sm" c="dimmed">
                          Try a different search.
                        </Text>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <Text c="dimmed" className="text-center sm:text-left">
                    Showing {pokemonList.results.length} of {pokemonList.count}{" "}
                    Pokémon
                    {searchTerm && ` for "${searchTerm}"`}
                  </Text>
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={goToPage}
                    onNext={nextPage}
                    onPrevious={previousPage}
                  />
                </div>
              </div>
            )}
          </div>
        </Container>
      </AppShell.Main>

      <PokemonModal
        pokemonId={selectedPokemon?.id || null}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </AppShell>
  );
};
