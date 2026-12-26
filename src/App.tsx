import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { Panier } from "./components/Panier";
import { catalogue } from "./catalogue.ts";
import type { Produit, LignePanier } from "./types.ts";
import {ajouterAuPanier,retirerDuPanier,nombreArticles} from "./panier.ts";

function App() {
    const [panier, setPanier] = useState<LignePanier[]>([]);

    function ajouter(produit: Produit): void {
        setPanier((ancienPanier) =>
            ajouterAuPanier(ancienPanier, produit)
        );
    }

    function retirer(idProduit: number): void {
        setPanier((ancienPanier) =>
            retirerDuPanier(ancienPanier, idProduit)
        );
    }

    return (
        <>
            <Entete nombreArticles={nombreArticles(panier)} />

            <main className="page">
                <section>
                    <Catalogue produits={catalogue} onAjouter={ajouter}/>
                </section>

                <Panier lignes={panier}  onRetirer={retirer} />
            </main>
        </>
    );
}

export default App;