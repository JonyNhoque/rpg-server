export interface Player {
  id: string;
  name: string;
  mapId: string;
  position: Position;
  lastUpdated: number;
}

export interface Position {
  x: number;
  y: number;
  direction?: number; // Optional: 2=down, 4=left, 6=right, 8=up
  timestamp?: number;
}

export interface Map {
  id: string;
  tiles: number[][];
  events: GameEvent[];
}

export interface GameEvent {
  id: number;
  x: number;
  y: number;
  trigger: string;
  commands: string[];
}

export interface GameState {
  players: Record<string, Player>;
  maps: Record<string, Map>;
  switches: Record<number, boolean>;
  variables: Record<number, string | number>;
}