import { useEffect, useState } from "react";
import { getGames } from "../api";
import "./GameCatalog.css";
import GameCard from "../GameCard/GameCard";
import Skeleton from "../Skeleton/Skeleton";
import type { Game } from "../../types";

const GameCatalog = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuerry] = useState<string>("");

  console.log(searchQuery);
  const delay = searchQuery ? 500 : 0;
  useEffect(() => {
    const timerId = setTimeout(() => {
      setIsLoading(true);
      const fetchGames = async () => {
        try {
          const data = await getGames(searchQuery);
          setGames(data.results);
        } catch (error: any) {
          setError(error.message);
        } finally {
          setIsLoading(false);
        }
      };

      fetchGames();
    }, delay);
    return () => {
      clearTimeout(timerId);
    };
  }, [searchQuery]);

  console.log(games);

  return (
    <div className="BlockOfGames">
      <input
        type="text"
        className="searchGame"
        value={searchQuery}
        onChange={(e) => setSearchQuerry(e.target.value)}
        placeholder="Введите название игры"
      />
      <div className="gamesGrid">
        {isLoading
          ? Array.from({ length: 20 }).map((_, index) => (
              <Skeleton key={index} />
            ))
          : games.map((game) => <GameCard key={game.id} game={game} />)}
      </div>
      <div>Заглушка для страниц</div>
    </div>
  );
};

export default GameCatalog;
