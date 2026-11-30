import { Navigate, Route, Routes } from "react-router-dom";
import Game from "./components/game/Game";
import Home from "./components/home/Home";
import Rules from "./components/rules/Rules";
import Scores from "./components/scores/Scores";
import { ROUTES } from "./constants/routes";

function App() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.GAME} element={<Game />} />
      <Route path={ROUTES.RULES} element={<Rules />} />
      <Route path={ROUTES.SCORES} element={<Scores />} />
      {/* Cualquier otra ruta vuelve al inicio */}
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}

export default App;
