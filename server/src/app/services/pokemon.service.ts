import { Pokemon } from '../../domain/types';
import { pokemonData } from '../../infra/pokemon-data';

export class PokemonService {
  private pokemon: Pokemon[] = pokemonData;

  getAllPokemon(): Pokemon[] {
    return [...this.pokemon];
  }

  getPokemonById(id: number): Pokemon | undefined {
    return this.pokemon.find(p => p.id === id);
  }

  searchPokemon(searchTerm: string): Pokemon[] {
    const term = searchTerm.toLowerCase();
    return this.pokemon.filter(p => 
      p.name.toLowerCase().includes(term)
    );
  }

  getPokemonPaginated(limit: number, offset: number, search?: string): any {
    let filteredPokemon = this.pokemon;
    
    if (search) {
      filteredPokemon = this.searchPokemon(search);
    }

    const totalCount = filteredPokemon.length;
    const results = filteredPokemon
      .slice(offset, offset + limit)
      .map(p => ({
        id: p.id,
        name: p.name,
        image: p.image
      }));

    const next = offset + limit < totalCount ? `?limit=${limit}&offset=${offset + limit}` : null;
    const previous = offset > 0 ? `?limit=${limit}&offset=${Math.max(0, offset - limit)}` : null;

    return {
      count: totalCount,
      next,
      previous,
      results
    };
  }
}
