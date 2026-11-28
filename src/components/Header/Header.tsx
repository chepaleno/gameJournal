import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <div className="headerDiv">
      <h1 className="gameJournalName">ChepalenoGame</h1>
      <nav className="routerBox">
        <Link to="/">Главная</Link>
        <Link to="/person">chepaleno</Link>
      </nav>
    </div>
  );
};

export default Header;
