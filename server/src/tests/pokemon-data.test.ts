import { PokemonService } from '../app/services/pokemon.service';
import { Pokemon } from '../domain/types';

describe('PokemonDataService', () => {
  let pokemonService: PokemonService;

  beforeEach(() => {
    pokemonService = new PokemonService();
  });

  describe('getAllPokemon', () => {
    it('should return all Pokémon', () => {
      const result = pokemonService.getAllPokemon();
      expect(result.length).toBeGreaterThanOrEqual(151);
      expect(result[0]).toHaveProperty('id');
      expect(result[0]).toHaveProperty('name');
      expect(result[0]).toHaveProperty('image');
    });
  });

  describe('getPokemonById', () => {
    it('should return Pokémon by valid ID', () => {
      const result = pokemonService.getPokemonById(1);
      expect(result).toBeDefined();
      expect(result?.id).toBe(1);
      expect(result?.name).toBe('bulbasaur');
    });

    it('should return undefined for invalid ID', () => {
      const result = pokemonService.getPokemonById(999);
      expect(result).toBeUndefined();
    });
  });

  describe('searchPokemon', () => {
    it('should search Pokémon by name', () => {
      const result = pokemonService.searchPokemon('char');
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((p: Pokemon) => p.name.includes('char'))).toBe(true);
    });

    it('should return empty array for search with no results', () => {
      const result = pokemonService.searchPokemon('xyz123');
      expect(result).toEqual([]);
    });

    it('should be case insensitive', () => {
      const result = pokemonService.searchPokemon('CHAR');
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('getPokemonPaginated', () => {
    it('should return correct pagination', () => {
      const result = pokemonService.getPokemonPaginated(5, 0);
      expect(result.results.length).toBe(5);
      expect(result.count).toBeGreaterThanOrEqual(151);
      expect(result.next).toBeDefined();
      expect(result.previous).toBeNull();
    });

    it('should return next page correctly', () => {
      const result = pokemonService.getPokemonPaginated(5, 5);
      expect(result.results.length).toBe(5);
      expect(result.previous).toBeDefined();
    });

    it('should filter by search', () => {
      const result = pokemonService.getPokemonPaginated(10, 0, 'char');
      expect(result.results.length).toBeLessThanOrEqual(10);
      expect(result.count).toBeGreaterThan(0);
    });

    it('should handle offset greater than total', () => {
      const result = pokemonService.getPokemonPaginated(5, 1000);
      expect(result.results.length).toBe(0);
      expect(result.count).toBeGreaterThanOrEqual(151);
    });
  });
});
