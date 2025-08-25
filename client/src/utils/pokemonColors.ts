export const pokemonTypeColors: Record<string, string> = {
  Grass: '#74CB48',
  Fire: '#F57D31',
  Water: '#6493EB',
  Bug: '#A7B723',
  Electric: '#F9CF30',
  Ghost: '#70559B',
  Normal: '#AAA67F',
  Psychic: '#FB5584',
  Steel: '#B7B9D0',
  Poison: '#A43E9E',
  Flying: '#A891EC',
  Rock: '#B69E31',
};

export const pokemonTypeMantineColors: Record<string, string> = {
  Grass: 'grass',
  Fire: 'fire',
  Water: 'water',
  Bug: 'bug',
  Electric: 'electric',
  Ghost: 'ghost',
  Normal: 'normal',
  Psychic: 'psychic',
  Steel: 'steel',
  Poison: 'poison',
  Flying: 'flying',
  Rock: 'rock',
};

export const getPrimaryTypeColor = (types: string[]): string => {
  if (!types || types.length === 0) return '#AAA67F';
  const firstType = types[0];
  if (!firstType) return '#AAA67F';
  return pokemonTypeColors[firstType] || '#AAA67F';
};

export const getPokemonTypeColor = (type: string): string => {
  return pokemonTypeMantineColors[type] || 'normal';
};