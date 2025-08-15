import { Router } from 'express';
import { Map, GameState } from '../types/game';

const router = Router();
const gameState: GameState = {
  players: {},
  maps: {},
  switches: {},
  variables: {}
};

// Get map data
router.get('/:mapId', (req, res) => {
  const { mapId } = req.params;
  
  if (!gameState.maps[mapId]) {
    // Create default map if doesn't exist
    gameState.maps[mapId] = {
      id: mapId,
      tiles: Array(100).fill(Array(100).fill(0)),
      events: []
    };
  }
  
  res.json(gameState.maps[mapId]);
});

export const mapRouter = router;