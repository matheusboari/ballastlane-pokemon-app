import { PaginationParams, Pokemon, PokemonListResponse } from '../../types/pokemon';
import { baseApi } from '../baseApi';

const pokemonApi = {
  async getPokemonList(params: PaginationParams): Promise<PokemonListResponse> {
    const response = await baseApi.get('/pokemon', { params });
    return response.data;
  },

  async getPokemonById(id: number): Promise<Pokemon> {
    const response = await baseApi.get(`/pokemon/${id}`);
    return response.data;
  },
};

export { pokemonApi };
