import React, { useEffect, useState } from "react";
import { getProduitById } from "../../api/api";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function ModifierProduit() {
  const { id } = useParams(); // ID du produit depuis l'URL
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nom: "",
    prix: "",
    promo: false,
    promoPrix: "",
    categorie: "",
    description: "",
    sku: "",
    image: "",
  });

  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  // Charger les infos du produit existant
  useEffect(() => {
    const fetchProduit = async () => {
      try {
        const produit = await getProduitById(id);
        setForm(produit);
      } catch (err) {
        console.error("Erreur de chargement du produit :", err);
        setMsg("Erreur lors du chargement du produit ❌");
      }
    };
    fetchProduit();
  }, [id]);

  // Gérer la modification
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      // ⚠️ On ignore "image" ici pour ne pas renvoyer l'ancienne URL
      for (const key in form) {
        if (key !== "image") fd.append(key, form[key]);
      }
      if (file) fd.append("image", file);

      // Envoi de la requête PUT
      const res = await axios.put(
        `${import.meta.env.VITE_API_URL_LOCAL}/products/${id}`,
        fd,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      console.log("✅ Produit modifié :", res.data);
      setMsg("Produit modifié avec succès ✅");

      // Redirection après succès
      setTimeout(() => navigate("/admin/produits"), 1500);
    } catch (err) {
      console.error("❌ Erreur modification produit :", err);
      const message =
        err.response?.data?.message ||
        err.response?.data?.error?.message ||
        err.message ||
        "Erreur inconnue";
      setMsg(message);
    }
  };

  // Gestion des champs texte et checkbox
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          ✏️ Modifier le produit
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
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
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Prix */}
          <div>
            <label className="block font-medium mb-2 text-gray-700">
              Prix (€)
            </label>
            <input
              name="prix"
              type="number"
              value={form.prix}
              onChange={handleChange}
              required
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
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          )}

          {/* Catégorie */}
          <div>
            <label className="block font-medium mb-2 text-gray-700">
              Catégorie
            </label>
            <input
              name="categorie"
              value={form.categorie}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-medium mb-2 text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              rows={5}
              value={form.description}
              onChange={handleChange}
              required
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
            {/* Affichage de l’image existante */}
            {form.image && !file && (
              <img
                src={form.image}
                alt="Produit"
                className="w-24 h-24 object-cover rounded-lg mt-3 border"
              />
            )}
          </div>

          {/* Bouton */}
          <button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            ✅ Enregistrer les modifications
          </button>
        </form>

        {msg && (
          <p className="text-center mt-4 font-medium text-blue-600">{msg}</p>
        )}
      </div>
    </div>
  );
}
