import React, { useEffect, useState } from "react";
import { getProduits, deleteProduit } from "../../api/api";
import { useNavigate } from "react-router-dom";

export default function Produits() {
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const [produits, setProduits] = useState([]);
    //   const [loading, setLoading] = useState(true);
    //   const [error, setError] = useState(null);
  
      useEffect(() => {
          const fetchProduits = async () => {
              try {
                //   setLoading(true);
                  const data = await getProduits();
  
                  // Vérification du type de réponse
                  if (Array.isArray(data)) {
                      setProduits(data);
                  } else if (data.products && Array.isArray(data.products)) {
                      setProduits(data.products);
                  } else {
                      console.error("⚠️ Format de données inattendu :", data);
                    //   setError("Les données reçues ne sont pas valides");
                  }
              } catch (err) {
                  console.error("Erreur lors du chargement des produits :", err);}
                //   setError("Impossible de charger les produits");
            //   } finally {
            //     //   setLoading(false);
            //   }
          };
  
          fetchProduits();
      }, []);

  // Supprimer un produit
  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce produit ?")) return;

    try {
      await deleteProduit(id);
      setMsg("Produit supprimé avec succès ✅");
      setProduits(produits.filter((p) => p.id !== id)); // retire du tableau
    } catch (err) {
      console.error("Erreur suppression :", err);
      setMsg("Erreur lors de la suppression ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">📦 Liste des produits</h1>

        {msg && (
          <div className="mb-4 text-center font-medium text-blue-600">{msg}</div>
        )}

        <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="py-3 px-4 text-left">Image</th>
              <th className="py-3 px-4 text-left">Nom</th>
              <th className="py-3 px-4 text-left">Prix</th>
              <th className="py-3 px-4 text-left">Catégorie</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {produits.length > 0 ? (
              produits.map((p) => (
                <tr key={p.id} className="border-t hover:bg-gray-50">
                  <td className="py-2 px-4">
                    <img
                      src={p.image}
                      alt={p.nom}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  </td>
                  <td className="py-2 px-4 font-medium">{p.nom}</td>
                  <td className="py-2 px-4">{p.prix} €</td>
                  <td className="py-2 px-4">{p.categorie}</td>
                  <td className="py-2 px-4 text-center space-x-2">
                    <button
                      onClick={() => navigate(`/admin/edit/${p.id}`)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600"
                    >
                      ✏️ Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700"
                    >
                      🗑️ Supprimer
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-4 text-gray-500">
                  Aucun produit trouvé.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
