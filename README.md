# TP 2 JavaScript --- Manipulation du DOM avec Objets et Tableaux

Encadré par : Pr. Abdelmajid BOUSSELHAM

## Objectif

Développer une application web dynamique permettant :

-   La création dynamique d'éléments HTML
-   La modification du contenu
-   La suppression d'éléments
-   Le calcul de données à partir d'un tableau

------------------------------------------------------------------------

## Structure du projet

TP2/ │── index.html │── script.js │── style.css └── screens/ ├──
ajouter1.png ├── ajouter2.png ├── modifier1.png ├── modifier2.png ├──
modifier3.png ├── resultat.png ├── supprimer1.png └── supprimer2.png

------------------------------------------------------------------------

## Partie 1 : Structure HTML

Créer une page contenant :

1.  Un titre principal.
2.  Un formulaire avec :
    -   Un champ texte (nom)
    -   Un champ nombre (prix)
    -   Un champ nombre (quantité)
    -   Un bouton avec onclick="ajouterElement()"
3.  Un tableau HTML vide pour afficher les éléments.
4.  Un paragraphe pour afficher un total calculé dynamiquement.

Screenshot : ![Structure HTML](screens/ajouter1.png)

------------------------------------------------------------------------

## Partie 2 : Structure des données

1.  Créer un tableau vide nommé elements.
2.  Créer une variable idCounter initialisée à 1.
3.  Chaque élément ajouté doit être un objet contenant :
    -   id
    -   nom
    -   prix
    -   quantite

Screenshot : ![Structure données](screens/ajouter2.png)

------------------------------------------------------------------------

## Partie 3 : Ajout dynamique

Créer la fonction :

function ajouterElement() {}

Cette fonction doit :

1.  Récupérer les valeurs des champs.
2.  Créer un objet.
3.  Ajouter l'objet au tableau.
4.  Réinitialiser les champs.
5.  Appeler afficherElements().
6.  Appeler calculerTotal().

Screenshot : ![Ajout dynamique](screens/modifier1.png)

------------------------------------------------------------------------

## Partie 4 : Manipulation du DOM

Créer la fonction :

function afficherElements() {}

Elle doit :

1.  Vider le contenu du tableau HTML.
2.  Parcourir le tableau elements.
3.  Créer dynamiquement une ligne
    ```{=html}
    <tr>
    ```
    et des cellules
    ```{=html}
    <td>
    ```
    .
4.  Ajouter un bouton :
    `<button onclick="supprimerElement(ID)">`{=html}Supprimer`</button>`{=html}
5.  Insérer les lignes avec appendChild().

Screenshot : ![Affichage DOM](screens/modifier2.png)

------------------------------------------------------------------------

## Partie 5 : Suppression

Créer :

function supprimerElement(id) {}

Cette fonction doit :

1.  Supprimer l'objet correspondant dans le tableau.
2.  Réafficher le tableau.
3.  Recalculer le total.

Screenshot : ![Suppression](screens/supprimer1.png)

------------------------------------------------------------------------

## Partie 6 : Calcul dynamique

Créer :

function calculerTotal() {}

Cette fonction doit :

1.  Parcourir le tableau.
2.  Calculer le total général (prix × quantité).
3.  Afficher le résultat dans le paragraphe prévu.

Screenshot : ![Résultat](screens/resultat.png)

------------------------------------------------------------------------

## Exécution du projet

1.  Télécharger le projet.
2.  Ouvrir index.html dans un navigateur.
3.  Ajouter, supprimer des éléments et observer le calcul automatique du
    total.
