import { BarreFiltres } from "./components/BarreFiltres.tsx";
import { Panier } from "./components/Panier.tsx";
import { retirerDuPanier } from "./panier.ts";
import { useState } from "react";
import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { catalogue } from "./catalogue.ts";
import { ajouterAuPanier, nombreArticles } from "./panier.ts";
import type { LignePanier, Produit } from "./types.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
const [categorie, setCategorie] = useState("toutes");

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }
  function retirer(idProduit: number): void {
  setPanier(retirerDuPanier(panier, idProduit));
}
const rechercheMinuscule = recherche.trim().toLowerCase();

const produitsAffiches = catalogue.filter((produit) => {
  const bonneCategorie =
    categorie === "toutes" || produit.categorie === categorie;

  const bonNom = produit.nom.toLowerCase().includes(rechercheMinuscule);

  return bonneCategorie && bonNom;
});

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
  <h2>Nos produits</h2>

 <BarreFiltres
  recherche={recherche}
  categorie={categorie}
  onRechercheChange={setRecherche}
  onCategorieChange={setCategorie}
/>

  <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
</section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;