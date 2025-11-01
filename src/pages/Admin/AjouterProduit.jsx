import React, { useState } from "react";
import { addProduit } from "../../api/api"; // ✅ import corrigé
// import { useNavigate } from "react-router-dom";

export default function AjouterProduit() {
    const [form, setForm] = useState({
        id: "",
        nom: "",
        prix: "",
        promo: false,
        promoPrix: "",
        categorie: "",
        description: "",
        sku: "",
    });

    const [msg, setMsg] = useState("");
    const [file, setFile] = useState(null);
    //   const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const fd = new FormData();
            for (const key in form) {
                fd.append(key, form[key]);
            }
            if (file) fd.append("image", file);

            // ✅ Appel de ton API backend
            const res = await addProduit(fd);
            console.log("✅ Produit ajouté :", res.data);

            setMsg("Produit ajouté avec succès ✅");

            // 🟢 Redirige vers une autre page admin si tu veux
            // navigate("/admin/dashboard");
            // ou rester sur la page :
            window.location.reload();
        } catch (err) {
            console.error("❌ Erreur ajout produit :", err);

            const message =
                err.response?.data?.message ||
                err.response?.data?.error?.message ||
                err.message ||
                "Erreur inconnue";

            setMsg(message);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                    🛍️ Ajouter un produit
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* ID */}
                    <div>
                        <label className="block font-medium mb-2 text-gray-700">ID</label>
                        <input
                            name="id"
                            value={form.id}
                            onChange={handleChange}
                            required
                            placeholder="Ex : O1"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    {/* Nom */}
                    <div>
                        <label className="block font-medium mb-2 text-gray-700">
                            Nom du produit
                        </label>
                        <input
                            name="nom"
                            value={form.nom}
                            onChange={handleChange}
                            required
                            placeholder="Ex : Crème hydratante"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    {/* Prix */}
                    <div>
                        <label className="block font-medium mb-2 text-gray-700">Prix (€)</label>
                        <input
                            name="prix"
                            type="number"
                            value={form.prix}
                            onChange={handleChange}
                            required
                            placeholder="15.99"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    {/* Promo */}
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            name="promo"
                            checked={form.promo}
                            onChange={handleChange}
                        />
                        <label>Produit en promotion ?</label>
                    </div>

                    {form.promo && (
                        <div>
                            <label className="block font-medium mb-2 text-gray-700">
                                Prix promo (€)
                            </label>
                            <input
                                name="promoPrix"
                                type="number"
                                value={form.promoPrix}
                                onChange={handleChange}
                                placeholder="12.99"
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>
                    )}

                    {/* Catégorie */}
                    <div>
                        <label className="block font-medium mb-2 text-gray-700">Catégorie</label>
                        <input
                            name="categorie"
                            value={form.categorie}
                            onChange={handleChange}
                            required
                            placeholder="Ex : Visage, Cheveux..."
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block font-medium mb-2 text-gray-700">Description</label>
                        <textarea
                            name="description"
                            rows={5}
                            value={form.description}
                            onChange={handleChange}
                            required
                            placeholder="Décris le produit ici..."
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    {/* SKU */}
                    <div>
                        <label className="block font-medium mb-2 text-gray-700">
                            Référence (SKU)
                        </label>
                        <input
                            name="sku"
                            value={form.sku}
                            onChange={handleChange}
                            required
                            placeholder="SKU-001"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    {/* Image */}
                    <div>
                        <label className="block font-medium mb-2 text-gray-700">
                            Image du produit
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setFile(e.target.files[0])}
                            className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0 file:text-sm file:font-semibold
                file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                        />
                    </div>

                    {/* Bouton */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
                    >
                        ✅ Ajouter le produit
                    </button>
                </form>

                {/* Message */}
                {msg && <p className="text-center mt-4 font-medium text-blue-600">{msg}</p>}
            </div>
        </div>
    );
}
