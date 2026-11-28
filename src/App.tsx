import { Route, Routes } from "react-router-dom";
import "./App.css";
import GameCatalog from "./components/pages/GameCatalog";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Person from "./components/pages/Person";

function App() {
  return (
    <div className="bcg">
      <Header />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<GameCatalog />} />
          <Route path="/person" element={<Person />} />
        </Routes>
      </div>
      <div className="footerMain">
        <Footer />
      </div>
    </div>
  );
}

export default App;
