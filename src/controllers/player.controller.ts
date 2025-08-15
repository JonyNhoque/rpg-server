import { Router } from 'express';
import { Player, GameState } from '../types/game';

const router = Router();
const gameState: GameState = {
  players: {},
  maps: {},
  switches: {},
  variables: {}
};

// Player login
// router.post('/login/:id/:mapId/:x/:y', (req, res) => {
//   const { id, mapId, x, y } = req.params;
  
//   const player: Player = {
//     id,
//     name: `Player ${id}`,
//     mapId,
//     position,
//   };
  
//   gameState.players[id] = player;
//   res.json({ success: true, player });
// });

// Player logout
router.post('/logout/:id', (req, res) => {
  const { id } = req.params;
  delete gameState.players[id];
  res.json({ success: true });
});

export const playerRouter = router;