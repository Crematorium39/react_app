    import { useEffect, useState } from "react";
    import Carte from "../components/Carte";
import { useNavigate } from "react-router-dom";

    function Accueil() {
        const [recettes, setRecettes] = useState([]);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState("");
        const navigate = useNavigate()

        useEffect(() => {
            const controller = new AbortController();

            fetch("http://localhost:4000/recettes", {
            signal: controller.signal,
            })
            .then((res) => {
                if (!res.ok) {
                throw new Error("Erreur serveur");
                }
                return res.json();
            })
            .then((data) => {
                setRecettes(data);
                setLoading(false);
            })
            .catch((err) => {
                if (err.name !== "AbortError") {
                setError(err.message);
                setLoading(false);
                }
            });

            return () => controller.abort();
        }, []);

        if (loading) return <h2>Chargement...</h2>;

        if (error) return <h2>{error}</h2>;


    function ajouter(a) {
            navigate("/ajouter")
        }

        return (
            
            <div>
                <div className="hero">
                    <h1>🍽️ RESTAURANT LUXE</h1>
                    <p>Expérience gastronomique digitale</p>
                </div>
                <button onClick={() => ajouter()}>Ajouter une recette</button>
                <h1>Recettes de cuisine</h1>
                {recettes.map((recette) => (
                    <Carte
                        key={recette.id}
                        recette={recette}
                    />
                ))}
            </div>
            
        );
    }

    export default Accueil;
    