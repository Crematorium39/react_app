    import { useState } from "react";
    import { useNavigate } from "react-router-dom";
    

    function Ajouter() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        titre: "",
        ingredients: "",
        instructions: "",
        imageUrl: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
        ...form,
        [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
        !form.titre ||
        !form.ingredients ||
        !form.instructions
        ) {
        setError("Tous les champs obligatoires doivent être remplis");
        return;
        }

        try {
        setLoading(true);

        const response = await fetch(
            "http://localhost:4000/recettes",
            {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
            }
        );

        if (!response.ok) {
            throw new Error();
        }

        navigate("/");
        } catch {
        setError("Erreur lors de l'ajout");
        } finally {
        setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
        <h1>Ajouter une recette</h1>

        <input
            name="titre"
            placeholder="Titre"
            value={form.titre}
            onChange={handleChange}
        />

        <textarea
            name="ingredients"
            placeholder="Ingrédients"
            value={form.ingredients}
            onChange={handleChange}
        />

        <textarea
            name="instructions"
            placeholder="Instructions"
            value={form.instructions}
            onChange={handleChange}
        />

        <input
            name="imageUrl"
            placeholder="URL image"
            value={form.imageUrl}
            onChange={handleChange}
        />

        {error && <p>{error}</p>}

        <button disabled={loading}>
            {loading ? "Publication..." : "Publier"}
        </button>
        </form>
    );
    }

    export default Ajouter;