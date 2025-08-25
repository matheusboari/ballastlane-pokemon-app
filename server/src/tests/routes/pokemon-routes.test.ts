import request from 'supertest';
import app from '../../index';

describe('Pokemon Routes', () => {
  describe('GET /api/pokemon', () => {
    it('should return paginated list of Pokémon', async () => {
      const response = await request(app)
        .get('/api/pokemon')
        .query({ limit: 5, offset: 0 });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('count');
      expect(response.body).toHaveProperty('results');
      expect(response.body.results).toHaveLength(5);
      expect(response.body.results[0]).toHaveProperty('id');
      expect(response.body.results[0]).toHaveProperty('name');
      expect(response.body.results[0]).toHaveProperty('image');
    });

    it('should use default values for pagination', async () => {
      const response = await request(app)
        .get('/api/pokemon');

      expect(response.status).toBe(200);
      expect(response.body.results).toHaveLength(20); // default value
    });

    it('should filter by search', async () => {
      const response = await request(app)
        .get('/api/pokemon')
        .query({ search: 'char', limit: 10 });

      expect(response.status).toBe(200);
      expect(response.body.results.length).toBeLessThanOrEqual(10);
      expect(response.body.results.every((p: any) => p.name.includes('char'))).toBe(true);
    });

    it('should validate pagination parameters', async () => {
      const response = await request(app)
        .get('/api/pokemon')
        .query({ limit: -1, offset: -5 });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('GET /api/pokemon/:id', () => {
    it('should return Pokémon by valid ID', async () => {
      const response = await request(app)
        .get('/api/pokemon/1');

      expect(response.status).toBe(200);
      expect(response.body.id).toBe(1);
      expect(response.body.name).toBe('bulbasaur');
      expect(response.body).toHaveProperty('abilities');
      expect(response.body).toHaveProperty('moves');
      expect(response.body).toHaveProperty('forms');
    });

    it('should return 404 for non-existent ID', async () => {
      const response = await request(app)
        .get('/api/pokemon/999');

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error');
    });

    it('should return 400 for invalid ID', async () => {
      const response = await request(app)
        .get('/api/pokemon/invalid');

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    it('should return 400 for negative ID', async () => {
      const response = await request(app)
        .get('/api/pokemon/-1');

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });
});
