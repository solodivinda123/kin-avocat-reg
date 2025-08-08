# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Système de navigation responsive amélioré
- Support pour les très petits écrans (360px)
- Optimisations de performance pour mobile

### Changed
- Amélioration de la structure CSS pour une meilleure maintenabilité
- Refactoring du système de modals

### Fixed
- Problèmes d'affichage sur certains navigateurs mobiles
- Bugs de validation de formulaires

## [1.0.0] - 2024-01-15

### Added
- **Page d'accueil complète** avec carousel hero section
- **Système de navigation** avec barre de recherche et scanner QR
- **Formulaire d'inscription** complet avec validation
- **Système de paiement** multi-méthodes (M-Pesa, Orange Money, Visa)
- **Système de vérification QR** avec scanner intégré
- **Page de présentation institutionnelle** moderne et animée
- **Page "À propos de la plateforme"** avec informations détaillées
- **Design responsive** complet (mobile, tablette, desktop)
- **Animations CSS** fluides et professionnelles
- **Validation de formulaires** en temps réel
- **Auto-sauvegarde** des données de formulaires
- **Accessibilité** complète (WCAG 2.1 AA)
- **Performance optimisée** avec chargement rapide

### Features
- **Hero Section** : Carousel automatique avec 3 slides
- **Navigation** : Barre de recherche et bouton QR scanner
- **Formulaires** : Inscription complète avec upload de fichiers
- **Paiement** : Interface sécurisée avec confirmation email
- **QR Scanner** : Vérification d'identité avec caméra
- **Responsive** : 4 breakpoints principaux (360px, 480px, 768px, 1024px)
- **Animations** : Transitions fluides et effets hover
- **Validation** : Vérification client-side des données
- **Sécurité** : Protection contre la perte de données

### Technical
- **HTML5** : Structure sémantique et accessible
- **CSS3** : Grid, Flexbox, Animations, Variables CSS
- **JavaScript ES6+** : Modules, Classes, Async/Await
- **Font Awesome 6.0** : Icônes professionnelles
- **Google Fonts** : Typographie Inter
- **QR Code** : Génération et lecture avec qrcode.min.js

## [0.9.0] - 2024-01-10

### Added
- Structure de base du projet
- Page d'accueil initiale
- Styles CSS de base
- Fonctionnalités JavaScript essentielles

### Changed
- Amélioration de la structure des fichiers
- Optimisation du code CSS

### Fixed
- Corrections de bugs mineurs
- Amélioration de la compatibilité navigateur

## [0.8.0] - 2024-01-05

### Added
- Première version du design
- Structure HTML de base
- Styles CSS initiaux

### Changed
- Refinements du design
- Amélioration de l'expérience utilisateur

---

## Types de Changements

- **Added** : Nouvelles fonctionnalités
- **Changed** : Changements dans les fonctionnalités existantes
- **Deprecated** : Fonctionnalités qui seront supprimées
- **Removed** : Fonctionnalités supprimées
- **Fixed** : Corrections de bugs
- **Security** : Corrections de vulnérabilités

## Format des Messages de Commit

Nous utilisons le format [Conventional Commits](https://www.conventionalcommits.org/) :

- `feat:` : Nouvelles fonctionnalités
- `fix:` : Corrections de bugs
- `docs:` : Documentation
- `style:` : Changements de style (formatage, etc.)
- `refactor:` : Refactoring de code
- `test:` : Ajout ou modification de tests
- `chore:` : Tâches de maintenance

## Exemples

```bash
git commit -m "feat: ajouter système de paiement M-Pesa"
git commit -m "fix: corriger bug de validation email"
git commit -m "docs: mettre à jour README.md"
git commit -m "style: améliorer responsive design"
```

---

**Note** : Ce changelog est maintenu manuellement. Veuillez ajouter vos changements dans la section appropriée lors de vos contributions.
