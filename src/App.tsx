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

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }
  function retirer(idProduit: number): void {
  setPanier(retirerDuPanier(panier, idProduit));
}

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
          <h2>Nos produits</h2>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>

        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;