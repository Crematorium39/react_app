    import { Link } from "react-router-dom";

    function Barre() {
    return (
        <nav>
        <Link to="/">Accueil</Link>
        <Link to="/ajouter">Ajouter</Link>
        </nav>
    );
    }

    export default Barre;