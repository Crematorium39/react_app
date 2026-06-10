import { Routes, Route } from "react-router-dom";
import Barre from "./components/Barre";
import Acceuil from "./pages/Accueil";
import Ajouter from "./pages/Ajouter";
import Detail from "./pages/Detail";

function App() {
  return (
    <>
      

      <Routes>
        <Route path="/" element={<Acceuil />} />
        <Route path="/ajouter" element={<Ajouter />} />
        <Route path="/recette/:id" element={<Detail />} />
      </Routes>
    </>
  );
}

export default App