import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue.ts";
import type { Produit, LignePanier } from "./types.ts";
import { ajouterAuPanier, nombreArticles} from "./panier.ts";

function App() {
    // Création de l'état du panier
    const [panier, setPanier] = useState<LignePanier[]>([]);

    // Fonction pour ajouter un produit
    function ajouter(produit: Produit): void {
        setPanier((ancienPanier) =>
            ajouterAuPanier(ancienPanier, produit)
        );
    }

    return (
        <>
            <Entete nombreArticles={nombreArticles(panier)} />

            <main className="page">
                <section>
                    <Catalogue produits={catalogue} onAjouter={ajouter}/>
                </section>

                <aside className="panier">
                    <h2>Mon panier</h2>
                </aside>
            </main>
        </>
    );
}

export default App;