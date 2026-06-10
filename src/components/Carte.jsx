    import { Link } from "react-router-dom";

    function Carte({ recette }) {
    return (
        <div className="card">
        <img src={recette.imageUrl} alt={recette.titre} />

        <div className="card-content">
            <h3>{recette.titre}</h3>
            <p>{recette.ingredients}</p>

            <Link to={`/recette/${recette.id}`}>
            Voir le plat
            </Link>
        </div>
        </div>
    );
    }

    export default Carte;