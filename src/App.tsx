import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { Panier } from "./components/Panier";
import { catalogue } from "./catalogue.ts";
import type { Produit, LignePanier } from "./types.ts";
import {ajouterAuPanier,retirerDuPanier,nombreArticles} from "./panier.ts";

function App() {
    const [recherche, setRecherche] = useState<string>("");
    const [categorie, setCategorie] = useState<string>("toutes");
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

    const texte = recherche.trim().toLowerCase();

    const produitsAffiches = catalogue.filter((p) => {
        const bonneCategorie =
         categorie === "toutes" || p.categorie === categorie;

         const bonNom = p.nom.toLowerCase().includes(texte);

     return bonneCategorie && bonNom;
    });

    return (
        <>
            <Entete nombreArticles={nombreArticles(panier)} />

            <main className="page">
               <section>
                    <div className="filtres">
                        <input
                            type="search"
                            placeholder="Rechercher un produit"
                            value={recherche}
                            onChange={(evenement) => setRecherche(evenement.target.value)}
                        />

                        <select
                            value={categorie}
                            onChange={(evenement) => setCategorie(evenement.target.value)}
                        >
                            <option value="toutes">Toutes les catégories</option>
                            <option value="vetements">Vêtements</option>
                            <option value="chaussures">Chaussures</option>
                            <option value="accessoires">Accessoires</option>
                            <option value="maison">Maison</option>
                        </select>
                    </div>

                    <Catalogue produits={produitsAffiches} onAjouter={ajouter}/>
                </section>

                <Panier lignes={panier}  onRetirer={retirer} />
            </main>
        </>
    );
}

export default App;