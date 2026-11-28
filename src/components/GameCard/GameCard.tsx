import type { Game } from "../../types";
import { useCollection } from "../context/CollectionContext";

interface GameCardProps {
  game: Game;
}

import "./GameCard.css";

const GameCard = ({ game }: GameCardProps) => {
  if (!game) return null;
  const { addGame, removeGame, savedGames } = useCollection();
  let gameInCollection = savedGames.some((g) => g.id === game.id);

  let color = "gray";
  if (game.metacritic !== null) {
    if (game.metacritic >= 75) {
      color = "green";
    }
    if (game.metacritic < 75 && game.metacritic >= 50) {
      color = "yellow";
    }
    if (game.metacritic < 50) {
      color = "red";
    }
  } else {
  }

  const addGameToSave = () => {
    addGame(game);
  };

  const removeGameToSave = () => {
    removeGame(game.id);
  };

  return (
    <div className="gameCard">
      <img
        className="gameImg"
        src={game.background_image || "дефолтная_картинка.jpg"}
        alt={game.name}
      />
      <div className="blurN"></div>

      <div className="cardHeader">
        {gameInCollection ?  (
          <div className="addedToCollection" onClick={removeGameToSave}>
            ✓
          </div>
        ):(
          <div className="addToCollection" onClick={addGameToSave}>
            +
          </div>
        ) }
        <div className={`gameStats + ${color}`}>{game.metacritic || "-"}</div>
      </div>

      <div className="cardFooter">
        <div className="gameName">{game.name}</div>
      </div>
    </div>
  );
};

export default GameCard;
