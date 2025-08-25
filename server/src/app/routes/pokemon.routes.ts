import { Router, Request, Response } from 'express';
import { PokemonService } from '../services/pokemon.service';
import { validateQuery } from '../middleware/validation';
import { paginationSchema } from '../schemas/auth-schemas';

const router: Router = Router();
const pokemonService = new PokemonService();

// GET /api/pokemon
router.get('/', validateQuery(paginationSchema), (req: Request, res: Response) => {
  const { limit, offset, search } = req.query;
  
  try {
    const response = pokemonService.getPokemonPaginated(
      Number(limit) || 20,
      Number(offset) || 0,
      search as string
    );
    
    return res.json(response);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/pokemon/:id
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params['id'] || '0');
  
  if (isNaN(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid ID' });
  }

  const pokemon = pokemonService.getPokemonById(id);
  
  if (!pokemon) {
    return res.status(404).json({ error: 'Pokémon not found' });
  }

  return res.json(pokemon);
});

export default router;
