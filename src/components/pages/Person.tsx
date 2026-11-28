import { Link } from "react-router-dom";
import { useCollection } from "../context/CollectionContext";
import GameCard from "../GameCard/GameCard";
import "./Person.css";

const Person = () => {
  const { savedGames } = useCollection();

  return (
    <div className="blockOfSavedGames">
      {savedGames.length === 0 ? (
        <div className="noGameInCollection">
          Вы не добавили ни одну игру в коллекцию
          <Link to="/" className="linkToMain">
            Главная
          </Link>
        </div>
      ) : (
        <div className="savedGamesGrid">
          {savedGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Person;
