export interface Game {
  id: number;
  name: string;
  background_image: string | null;
  metacritic: number | null;
}

export interface RawgResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Game[];
}