import { Pokemon } from '../domain/types';

export const pokemonData: Pokemon[] = [
  {
    id: 1,
    name: 'bulbasaur',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
    types: ['Grass', 'Poison'],
    weight: 6.9,
    height: 0.7,
    description: 'There is a plant seed on its back right from the day this Pokémon is born. The seed slowly grows larger.',
    baseStats: {
      hp: 45,
      attack: 49,
      defense: 49,
      specialAttack: 65,
      specialDefense: 65,
      speed: 45
    },
    abilities: [
      { name: 'Overgrow', description: 'Powers up Grass-type moves when the Pokémon is in trouble.' },
      { name: 'Chlorophyll', description: 'Boosts the Pokémon\'s Speed stat in harsh sunlight.' }
    ],
    moves: [
      { name: 'Tackle' },
      { name: 'Growl' },
      { name: 'Vine Whip' },
      { name: 'Poison Powder' }
    ],
    forms: [
      { name: 'Normal Form' }
    ]
  },
  {
    id: 2,
    name: 'ivysaur',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/2.png',
    types: ['Grass', 'Poison'],
    weight: 13.0,
    height: 1.0,
    description: 'When the bulb on its back grows large, it appears to lose the ability to stand on its hind legs.',
    baseStats: {
      hp: 60,
      attack: 62,
      defense: 63,
      specialAttack: 80,
      specialDefense: 80,
      speed: 60
    },
    abilities: [
      { name: 'Overgrow', description: 'Powers up Grass-type moves when the Pokémon is in trouble.' },
      { name: 'Chlorophyll', description: 'Boosts the Pokémon\'s Speed stat in harsh sunlight.' }
    ],
    moves: [
      { name: 'Tackle' },
      { name: 'Growl' },
      { name: 'Vine Whip' },
      { name: 'Poison Powder' },
      { name: 'Razor Leaf' }
    ],
    forms: [
      { name: 'Normal Form' }
    ]
  },
  {
    id: 3,
    name: 'venusaur',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png',
    types: ['Grass', 'Poison'],
    weight: 100.0,
    height: 2.0,
    description: 'The plant blooms when it is absorbing solar energy. It stays on the move to seek sunlight.',
    baseStats: {
      hp: 80,
      attack: 82,
      defense: 83,
      specialAttack: 100,
      specialDefense: 100,
      speed: 80
    },
    abilities: [
      { name: 'Overgrow', description: 'Powers up Grass-type moves when the Pokémon is in trouble.' },
      { name: 'Chlorophyll', description: 'Boosts the Pokémon\'s Speed stat in harsh sunlight.' }
    ],
    moves: [
      { name: 'Tackle' },
      { name: 'Growl' },
      { name: 'Vine Whip' },
      { name: 'Poison Powder' },
      { name: 'Razor Leaf' },
      { name: 'Solar Beam' }
    ],
    forms: [
      { name: 'Normal Form' },
      { name: 'Mega Venusaur' }
    ]
  },
  {
    id: 4,
    name: 'charmander',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
    types: ['Fire'],
    weight: 8.5,
    height: 0.6,
    description: 'It has a preference for hot things. When it rains, steam is said to spout from the tip of its tail.',
    baseStats: {
      hp: 39,
      attack: 52,
      defense: 43,
      specialAttack: 60,
      specialDefense: 50,
      speed: 65
    },
    abilities: [
      { name: 'Blaze', description: 'Powers up Fire-type moves when the Pokémon is in trouble.' },
      { name: 'Solar Power', description: 'Boosts the Pokémon\'s Special Attack stat in harsh sunlight.' }
    ],
    moves: [
      { name: 'Scratch' },
      { name: 'Growl' },
      { name: 'Ember' },
      { name: 'Smokescreen' }
    ],
    forms: [
      { name: 'Normal Form' }
    ]
  },
  {
    id: 5,
    name: 'charmeleon',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/5.png',
    types: ['Fire'],
    weight: 19.0,
    height: 1.1,
    description: 'It has a barbaric nature. In battle, it whips its fiery tail around and slashes away with sharp claws.',
    baseStats: {
      hp: 58,
      attack: 64,
      defense: 58,
      specialAttack: 80,
      specialDefense: 65,
      speed: 80
    },
    abilities: [
      { name: 'Blaze', description: 'Powers up Fire-type moves when the Pokémon is in trouble.' },
      { name: 'Solar Power', description: 'Boosts the Pokémon\'s Special Attack stat in harsh sunlight.' }
    ],
    moves: [
      { name: 'Scratch' },
      { name: 'Growl' },
      { name: 'Ember' },
      { name: 'Smokescreen' },
      { name: 'Fire Fang' }
    ],
    forms: [
      { name: 'Normal Form' }
    ]
  },
  {
    id: 6,
    name: 'charizard',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png',
    types: ['Fire', 'Flying'],
    weight: 90.5,
    height: 1.7,
    description: 'It spits fire that is hot enough to melt boulders. It may cause forest fires by blowing flames.',
    baseStats: {
      hp: 78,
      attack: 84,
      defense: 78,
      specialAttack: 109,
      specialDefense: 85,
      speed: 100
    },
    abilities: [
      { name: 'Blaze', description: 'Powers up Fire-type moves when the Pokémon is in trouble.' },
      { name: 'Solar Power', description: 'Boosts the Pokémon\'s Special Attack stat in harsh sunlight.' }
    ],
    moves: [
      { name: 'Scratch' },
      { name: 'Growl' },
      { name: 'Ember' },
      { name: 'Smokescreen' },
      { name: 'Fire Fang' },
      { name: 'Air Slash' }
    ],
    forms: [
      { name: 'Normal Form' },
      { name: 'Mega Charizard X' },
      { name: 'Mega Charizard Y' }
    ]
  },
  {
    id: 7,
    name: 'squirtle',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',
    types: ['Water'],
    weight: 9.0,
    height: 0.5,
    description: 'When it retracts its long neck into its shell, it squirts out water with vigorous force.',
    baseStats: {
      hp: 44,
      attack: 48,
      defense: 65,
      specialAttack: 50,
      specialDefense: 64,
      speed: 43
    },
    abilities: [
      { name: 'Torrent', description: 'Powers up Water-type moves when the Pokémon is in trouble.' },
      { name: 'Rain Dish', description: 'The Pokémon gradually regains HP in rain.' }
    ],
    moves: [
      { name: 'Tackle' },
      { name: 'Tail Whip' },
      { name: 'Water Gun' },
      { name: 'Withdraw' }
    ],
    forms: [
      { name: 'Normal Form' }
    ]
  },
  {
    id: 8,
    name: 'wartortle',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/8.png',
    types: ['Water'],
    weight: 22.5,
    height: 1.0,
    description: 'It is recognized as a symbol of longevity. If its shell has algae on it, that Wartortle is very old.',
    baseStats: {
      hp: 59,
      attack: 63,
      defense: 80,
      specialAttack: 65,
      specialDefense: 80,
      speed: 58
    },
    abilities: [
      { name: 'Torrent', description: 'Powers up Water-type moves when the Pokémon is in trouble.' },
      { name: 'Rain Dish', description: 'The Pokémon gradually regains HP in rain.' }
    ],
    moves: [
      { name: 'Tackle' },
      { name: 'Tail Whip' },
      { name: 'Water Gun' },
      { name: 'Withdraw' },
      { name: 'Bite' }
    ],
    forms: [
      { name: 'Normal Form' }
    ]
  },
  {
    id: 9,
    name: 'blastoise',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png',
    types: ['Water'],
    weight: 85.5,
    height: 1.6,
    description: 'It crushes its foe under its heavy body to cause fainting. In a pinch, it will withdraw inside its shell.',
    baseStats: {
      hp: 79,
      attack: 83,
      defense: 100,
      specialAttack: 85,
      specialDefense: 105,
      speed: 78
    },
    abilities: [
      { name: 'Torrent', description: 'Powers up Water-type moves when the Pokémon is in trouble.' },
      { name: 'Rain Dish', description: 'The Pokémon gradually regains HP in rain.' }
    ],
    moves: [
      { name: 'Tackle' },
      { name: 'Tail Whip' },
      { name: 'Water Gun' },
      { name: 'Withdraw' },
      { name: 'Bite' },
      { name: 'Hydro Pump' }
    ],
    forms: [
      { name: 'Normal Form' },
      { name: 'Mega Blastoise' }
    ]
  },
  {
    id: 10,
    name: 'caterpie',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10.png',
    types: ['Bug'],
    weight: 2.9,
    height: 0.3,
    description: 'Its short feet are tipped with suction pads that enable it to tirelessly climb slopes and walls.',
    baseStats: {
      hp: 45,
      attack: 30,
      defense: 35,
      specialAttack: 20,
      specialDefense: 20,
      speed: 45
    },
    abilities: [
      { name: 'Shield Dust', description: 'This Pokémon\'s dust blocks the additional effects of attacks taken.' },
      { name: 'Run Away', description: 'Enables a sure getaway from wild Pokémon.' }
    ],
    moves: [
      { name: 'Tackle' },
      { name: 'String Shot' },
      { name: 'Bug Bite' }
    ],
    forms: [
      { name: 'Normal Form' }
    ]
  }
];

for (let i = 11; i <= 151; i++) {
  const pokemonNames = [
    'metapod', 'butterfree', 'weedle', 'kakuna', 'beedrill',
    'pidgey', 'pidgeotto', 'pidgeot', 'rattata', 'raticate',
    'spearow', 'fearow', 'ekans', 'arbok', 'pichu',
    'pikachu', 'raichu', 'sandshrew', 'sandslash', 'nidoran-f',
    'nidorina', 'nidoqueen', 'nidoran-m', 'nidorino', 'nidoking',
    'cleffa', 'clefairy', 'clefable', 'vulpix', 'ninetales',
    'jigglypuff', 'wigglytuff', 'zubat', 'golbat', 'oddish',
    'gloom', 'vileplume', 'paras', 'parasect', 'venonat',
    'venomoth', 'diglett', 'dugtrio', 'meowth', 'persian',
    'psyduck', 'golduck', 'mankey', 'primeape', 'growlithe',
    'arcanine', 'poliwag', 'poliwhirl', 'poliwrath', 'abra',
    'kadabra', 'alakazam', 'machop', 'machoke', 'machamp',
    'bellsprout', 'weepinbell', 'victreebel', 'tentacool', 'tentacruel',
    'geodude', 'graveler', 'golem', 'ponyta', 'rapidash',
    'slowpoke', 'slowbro', 'magnemite', 'magneton', 'farfetchd',
    'doduo', 'dodrio', 'seel', 'dewgong', 'grimer',
    'muk', 'shellder', 'cloyster', 'gastly', 'haunter',
    'gengar', 'onix', 'drowzee', 'hypno', 'krabby',
    'kingler', 'voltorb', 'electrode', 'exeggcute', 'exeggutor',
    'cubone', 'marowak', 'hitmonlee', 'hitmonchan', 'lickitung',
    'koffing', 'weezing', 'rhyhorn', 'rhydon', 'chansey',
    'tangela', 'kangaskhan', 'horsea', 'seadra', 'goldeen',
    'seaking', 'staryu', 'starmie', 'mr-mime', 'scyther',
    'jynx', 'electabuzz', 'magmar', 'pinsir', 'tauros',
    'magikarp', 'gyarados', 'lapras', 'ditto', 'vaporeon',
    'jolteon', 'flareon', 'omanyte', 'omastar', 'kabuto',
    'kabutops', 'aerodactyl', 'snorlax', 'articuno', 'zapdos',
    'moltres', 'dratini', 'dragonair', 'dragonite', 'mewtwo',
    'mew'
  ];
  
  if (i <= pokemonNames.length + 10) {
    const name = pokemonNames[i - 11];
    
    // Mapeamento de tipos baseado nos nomes dos Pokémon
    const getPokemonTypes = (pokemonName: string): string[] => {
      const typeMap: { [key: string]: string[] } = {
        // Bug types
        'metapod': ['Bug'],
        'butterfree': ['Bug', 'Flying'],
        'weedle': ['Bug', 'Poison'],
        'kakuna': ['Bug', 'Poison'],
        'beedrill': ['Bug', 'Poison'],
        'paras': ['Bug', 'Grass'],
        'parasect': ['Bug', 'Grass'],
        'venonat': ['Bug', 'Poison'],
        'venomoth': ['Bug', 'Poison'],
        'scyther': ['Bug', 'Flying'],
        'pinsir': ['Bug'],
        
        // Flying types
        'pidgey': ['Normal', 'Flying'],
        'pidgeotto': ['Normal', 'Flying'],
        'pidgeot': ['Normal', 'Flying'],
        'spearow': ['Normal', 'Flying'],
        'fearow': ['Normal', 'Flying'],
        'zubat': ['Poison', 'Flying'],
        'golbat': ['Poison', 'Flying'],
        'doduo': ['Normal', 'Flying'],
        'dodrio': ['Normal', 'Flying'],
        'aerodactyl': ['Rock', 'Flying'],
        
        // Normal types
        'rattata': ['Normal'],
        'raticate': ['Normal'],
        'meowth': ['Normal'],
        'persian': ['Normal'],
        'ditto': ['Normal'],
        'tauros': ['Normal'],
        'snorlax': ['Normal'],
        'mew': ['Psychic'],
        
        // Poison types
        'ekans': ['Poison'],
        'arbok': ['Poison'],
        'nidoran-f': ['Poison'],
        'nidorina': ['Poison'],
        'nidoqueen': ['Poison', 'Ground'],
        'nidoran-m': ['Poison'],
        'nidorino': ['Poison'],
        'nidoking': ['Poison', 'Ground'],
        'grimer': ['Poison'],
        'muk': ['Poison'],
        'koffing': ['Poison'],
        'weezing': ['Poison'],
        
        // Electric types
        'pichu': ['Electric'],
        'pikachu': ['Electric'],
        'raichu': ['Electric'],
        'voltorb': ['Electric'],
        'electrode': ['Electric'],
        'electabuzz': ['Electric'],
        'jolteon': ['Electric'],
        'zapdos': ['Electric', 'Flying'],
        
        // Ground types
        'sandshrew': ['Ground'],
        'sandslash': ['Ground'],
        'diglett': ['Ground'],
        'dugtrio': ['Ground'],
        'cubone': ['Ground'],
        'marowak': ['Ground'],
        'rhyhorn': ['Ground', 'Rock'],
        'rhydon': ['Ground', 'Rock'],
        
        // Psychic types
        'abra': ['Psychic'],
        'kadabra': ['Psychic'],
        'alakazam': ['Psychic'],
        'drowzee': ['Psychic'],
        'hypno': ['Psychic'],
        'mr-mime': ['Psychic'],
        'jynx': ['Ice', 'Psychic'],
        'mewtwo': ['Psychic'],
        
        // Fighting types
        'mankey': ['Fighting'],
        'primeape': ['Fighting'],
        'machop': ['Fighting'],
        'machoke': ['Fighting'],
        'machamp': ['Fighting'],
        'hitmonlee': ['Fighting'],
        'hitmonchan': ['Fighting'],
        
        // Fire types
        'growlithe': ['Fire'],
        'arcanine': ['Fire'],
        'ponyta': ['Fire'],
        'rapidash': ['Fire'],
        'magmar': ['Fire'],
        'flareon': ['Fire'],
        'moltres': ['Fire', 'Flying'],
        
        // Water types
        'poliwag': ['Water'],
        'poliwhirl': ['Water'],
        'poliwrath': ['Water', 'Fighting'],
        'psyduck': ['Water'],
        'golduck': ['Water'],
        'seel': ['Water'],
        'dewgong': ['Water', 'Ice'],
        'horsea': ['Water'],
        'seadra': ['Water'],
        'goldeen': ['Water'],
        'seaking': ['Water'],
        'staryu': ['Water'],
        'starmie': ['Water', 'Psychic'],
        'magikarp': ['Water'],
        'gyarados': ['Water', 'Flying'],
        'lapras': ['Water', 'Ice'],
        'vaporeon': ['Water'],
        'omanyte': ['Rock', 'Water'],
        'omastar': ['Rock', 'Water'],
        'kabuto': ['Rock', 'Water'],
        'kabutops': ['Rock', 'Water'],
        
        // Grass types
        'oddish': ['Grass', 'Poison'],
        'gloom': ['Grass', 'Poison'],
        'vileplume': ['Grass', 'Poison'],
        'bellsprout': ['Grass', 'Poison'],
        'weepinbell': ['Grass', 'Poison'],
        'victreebel': ['Grass', 'Poison'],
        'tangela': ['Grass'],
        'exeggcute': ['Grass', 'Psychic'],
        'exeggutor': ['Grass', 'Psychic'],
        
        // Rock types
        'geodude': ['Rock', 'Ground'],
        'graveler': ['Rock', 'Ground'],
        'golem': ['Rock', 'Ground'],
        'onix': ['Rock', 'Ground'],
        'krabby': ['Water'],
        'kingler': ['Water'],
        
        // Ice types
        'slowpoke': ['Water', 'Psychic'],
        'slowbro': ['Water', 'Psychic'],
        'articuno': ['Ice', 'Flying'],
        
        // Steel types (Magnemite family)
        'magnemite': ['Electric', 'Steel'],
        'magneton': ['Electric', 'Steel'],
        
        // Dragon types
        'dratini': ['Dragon'],
        'dragonair': ['Dragon'],
        'dragonite': ['Dragon', 'Flying'],
        
        // Fairy types (Cleffa family)
        'cleffa': ['Fairy'],
        'clefairy': ['Fairy'],
        'clefable': ['Fairy'],
        
        // Ghost types
        'gastly': ['Ghost', 'Poison'],
        'haunter': ['Ghost', 'Poison'],
        'gengar': ['Ghost', 'Poison'],
        
        // Fairy types (Jigglypuff family)
        'jigglypuff': ['Normal', 'Fairy'],
        'wigglytuff': ['Normal', 'Fairy'],
        
        // Fire types (Vulpix family)
        'vulpix': ['Fire'],
        'ninetales': ['Fire'],
        
        // Water types (Tentacool family)
        'tentacool': ['Water', 'Poison'],
        'tentacruel': ['Water', 'Poison'],
        
        // Water types (Shellder family)
        'shellder': ['Water'],
        'cloyster': ['Water', 'Ice'],
        
        // Normal types
        'lickitung': ['Normal'],
        'chansey': ['Normal'],
        'kangaskhan': ['Normal'],
        'farfetchd': ['Normal', 'Flying'],
      };
      
      return typeMap[pokemonName] || ['Normal'];
    };
    
    pokemonData.push({
      id: i,
      name: name || 'Unknown',
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${i}.png`,
      types: getPokemonTypes(name || ''),
      weight: Math.floor(Math.random() * 100) + 1, // Peso aleatório entre 1-100kg
      height: (Math.random() * 2) + 0.3, // Altura aleatória entre 0.3-2.3m
      description: `A ${getPokemonTypes(name || '')[0] || 'Normal'} type Pokémon with unique abilities and characteristics.`,
      baseStats: {
        hp: Math.floor(Math.random() * 100) + 30,
        attack: Math.floor(Math.random() * 100) + 30,
        defense: Math.floor(Math.random() * 100) + 30,
        specialAttack: Math.floor(Math.random() * 100) + 30,
        specialDefense: Math.floor(Math.random() * 100) + 30,
        speed: Math.floor(Math.random() * 100) + 30
      },
      abilities: [
        { name: 'Ability 1', description: 'A basic ability description.' },
        { name: 'Ability 2', description: 'Another ability description.' }
      ],
      moves: [
        { name: 'Move 1' },
        { name: 'Move 2' },
        { name: 'Move 3' },
        { name: 'Move 4' }
      ],
      forms: [
        { name: 'Normal Form' }
      ]
    });
  }
}
