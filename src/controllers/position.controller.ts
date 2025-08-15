import { Router } from 'express';
import { GameState } from '../types/game';

const router = Router();
const gameState: GameState = {
  players: {},
  maps: {},
  switches: {},
  variables: {}
};

// Update player position
router.post('/move', (req, res) => {
  const { playerId, x, y, mapId, direction } = req.body;
  
  /* if (!gameState.players[playerId]) {
    return res.status(404).json({ success: false, error: 'Player not found' });
  } */

  gameState.players[playerId].position = { 
    x: Number(x),
    y: Number(y),
    direction: req.body.direction // Optional
  };
  gameState.players[playerId].mapId = mapId;
  gameState.players[playerId].lastUpdated = Date.now();

  res.json({ 
    success: true,
    position: gameState.players[playerId].position
  });
});

// Get all players on current map
router.get('/map/:mapId', (req, res) => {
  const { mapId } = req.params;
  const playersOnMap = Object.values(gameState.players)
    .filter(player => player.mapId === mapId)
    .map(player => ({
      id: player.id,
      name: player.name,
      position: player.position
    }));
    
  res.json({ players: playersOnMap });
});

export const positionRouter = router;