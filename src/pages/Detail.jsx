    import { useEffect, useState } from "react";
    import { useParams, Link } from "react-router-dom";
    

    function Detail() {
    const { id } = useParams();

    const [recette, setRecette] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        fetch(`http://localhost:4000/recettes/${id}`, {
        signal: controller.signal,
        })
        .then((res) => {
            if (!res.ok) {
            throw new Error("Recette introuvable");
            }
            return res.json();
        })
        .then((data) => {
            setRecette(data);
            setLoading(false);
        })
        .catch(() => {
            setLoading(false);
        });

        return () => controller.abort();
    }, [id]);

    if (loading) return <h2>Chargement...</h2>;

    if (!recette)
        return <h2>Recette non trouvée</h2>;

    return (
        <div>
        <h1>{recette.titre}</h1>

        <img
            src={recette.imageUrl}
            alt={recette.titre}
            width="400"
        />

        <h2>Ingrédients</h2>
        <p>{recette.ingredients}</p>

        <h2>Instructions</h2>
        <p>{recette.instructions}</p>

        <Link to="/">Retour</Link>
        </div>
    );
    }

    export default Detail;