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

## Résultat d'affichage du tableau

Screenshot : ![Résultat affichage](screens/resultat.png)

------------------------------------------------------------------------

## Partie Ajout

Créer la fonction :

function ajouterElement() {}

Cette fonction doit : 1. Récupérer les valeurs des champs. 2. Créer un
objet. 3. Ajouter l'objet au tableau. 4. Réinitialiser les champs. 5.
Appeler afficherElements(). 6. Appeler calculerTotal().

Screenshots : ![Ajout 1](screens/ajouter1.png) ![Ajout
2](screens/ajouter2.png)

------------------------------------------------------------------------

## Partie Suppression

Créer :

function supprimerElement(id) {}

Cette fonction doit : 1. Supprimer l'objet correspondant dans le
tableau. 2. Réafficher le tableau. 3. Recalculer le total.

Screenshots : ![Suppression 1](screens/supprimer1.png) ![Suppression
2](screens/supprimer2.png)

------------------------------------------------------------------------

## Partie Modification

La partie modification contient trois étapes illustrées ci-dessous.

Screenshots : ![Modification 1](screens/modifier1.png) ![Modification
2](screens/modifier2.png) ![Modification 3](screens/modifier3.png)

------------------------------------------------------------------------

## Calcul dynamique

Créer :

function calculerTotal() {}

Cette fonction doit : 1. Parcourir le tableau. 2. Calculer le total
général (prix × quantité). 3. Afficher le résultat dans le paragraphe
prévu.

------------------------------------------------------------------------

## Exécution du projet

1.  Télécharger le projet.
2.  Ouvrir index.html dans un navigateur.
3.  Tester l'ajout, la suppression et la modification des éléments.
