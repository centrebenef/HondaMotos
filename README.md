# Honda Moto

Site de présentation francophone, responsive et statique.

## Démarrage

Depuis la racine du dépôt, avec Python installé

```powershell
python -m http.server --directory public 8000
```

Ouvrir http://localhost:8000.

## Fonctionnalités

- Catalogue de neuf modèles avec filtres par catégorie
- Fiches avec cylindrée, puissance et architecture moteur
- Studio de visualisation avec zoom et manipulation au pointeur ou au clavier
- Comparateur et configuration enregistrée dans le navigateur
- Préparation d’une demande d’essai dans le logiciel de messagerie

## Ressources

Les visuels proviennent du sélecteur de couleurs officiel Honda France. Les liens vers les fichiers d’origine figurent dans `public/models.json`, avec les pages des modèles. Les marques et visuels appartiennent à leurs titulaires respectifs. Vérifier les droits de publication avant une exploitation commerciale.

## Limites

Le studio manipule des vues photographiques 2D. Il ne fournit pas de géométrie 3D native C++ ou WebGL 2 conforme à TUPOLEV. La demande d’essai prépare un courriel sans destinataire prédéfini. Aucun serveur de traitement ni réservation effective n’est connecté. Les caractéristiques peuvent varier selon le millésime et le marché.

## Structure

- `public/index.html` — interface
- `public/style.css` — présentation responsive
- `public/app.js` — interactions et données techniques
- `public/models.json` — catalogue et provenance
- `public/assets/` — visuels Honda
