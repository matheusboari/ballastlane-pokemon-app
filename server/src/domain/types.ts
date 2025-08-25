export interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
  weight: number;
  height: number;
  description: string;
  baseStats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
  abilities: Ability[];
  moves: Move[];
  forms: Form[];
}

export interface Ability {
  name: string;
  description?: string;
}

export interface Move {
  name: string;
}

export interface Form {
  name: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonListItem {
  id: number;
  name: string;
  image: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface AuthUser {
  username: string;
}

export interface PaginationParams {
  limit: number;
  offset: number;
  search?: string;
}
