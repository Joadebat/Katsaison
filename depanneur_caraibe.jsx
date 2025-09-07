import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

const produits = [
  { id: 1, nom: "Jus de Goyave", prix: 4.99, image: "https://via.placeholder.com/150" },
  { id: 2, nom: "Épices Créoles", prix: 7.99, image: "https://via.placeholder.com/150" },
  { id: 3, nom: "Riz Haïtien", prix: 12.5, image: "https://via.placeholder.com/150" },
  { id: 4, nom: "Pikliz", prix: 5.0, image: "https://via.placeholder.com/150" },
];

export default function DepanneurCaraibe() {
  const [panier, setPanier] = useState([]);

  const ajouterAuPanier = (produit) => {
    setPanier([...panier, produit]);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-green-700 text-white p-6 shadow-md">
        <h1 className="text-3xl font-bold">Dépanneur Caraïbe</h1>
        <p className="text-sm">Produits authentiques des Caraïbes</p>
      </header>

      {/* Produits */}
      <main className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {produits.map((produit) => (
          <Card key={produit.id} className="shadow-lg">
            <img src={produit.image} alt={produit.nom} className="rounded-t-2xl w-full h-40 object-cover" />
            <CardContent className="p-4">
              <h2 className="text-lg font-semibold">{produit.nom}</h2>
              <p className="text-green-700 font-bold">${produit.prix.toFixed(2)}</p>
              <Button className="mt-2 w-full" onClick={() => ajouterAuPanier(produit)}>
                <ShoppingCart className="w-4 h-4 mr-2" /> Ajouter
              </Button>
            </CardContent>
          </Card>
        ))}
      </main>

      {/* À propos */}
      <section className="p-6 bg-white shadow-inner">
        <h2 className="text-2xl font-bold mb-2">À propos</h2>
        <p>
          Bienvenue au <strong>Dépanneur Caraïbe</strong> ! Nous offrons une variété de produits
          authentiques des Caraïbes : boissons tropicales, épices, condiments et bien plus encore.
        </p>
      </section>

      {/* Contact */}
      <section className="p-6 bg-gray-100">
        <h2 className="text-2xl font-bold mb-2">Contact</h2>
        <form className="grid gap-4 max-w-md">
          <input type="text" placeholder="Nom" className="border rounded p-2" />
          <input type="email" placeholder="Email" className="border rounded p-2" />
          <textarea placeholder="Message" className="border rounded p-2"></textarea>
          <Button type="submit">Envoyer</Button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center p-4 mt-6">
        <p>&copy; 2025 Dépanneur Caraïbe. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
