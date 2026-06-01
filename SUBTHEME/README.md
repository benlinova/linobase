# Sous-thème Linobase — THEMENAME

## Installation

1. Copier ce dossier dans `/themes/custom/`
2. Renommer le dossier et tous les fichiers `THEMENAME` par le nom du client
   (ex: `monentreprise`)
3. Activer le thème dans Drupal : Apparence > Activer et mettre par défaut
4. `drush cr`

## Personnalisation

### Couleurs & apparence
Modifier uniquement `scss/skin.scss` — redéfinir les variables `--lb-*` nécessaires.
Compiler avec Live Sass Compiler (VS Code) ou :
```
sass scss/skin.scss css/skin.css
```

### Templates
Créer les templates dans `templates/` uniquement si une surcharge est nécessaire.
Drupal cherche d'abord dans le sous-thème, puis dans linobase.

### Logo & favicon
Remplacer `logo.svg` et `favicon.ico` par ceux du client.

## Exemple de skin sombre
```css
:root {
  --lb-color-primary:  #e8a000;
  --lb-site-bg:        #1a1a2e;
  --lb-site-color:     #f0f0f0;
  --lb-nav-bg:         #111111;
  --lb-nav-link-color: #ffffff;
  --lb-footer-bg:      #080808;
  --lb-card-bg:        #2a2a3e;
  --lb-wrapper-bg:     #13131f;
}
```
