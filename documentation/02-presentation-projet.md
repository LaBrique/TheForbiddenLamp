# Présentation du Projet - TheForbiddenLamp

## 1. Contexte du projet

### 1.1 Cadre pédagogique
**Formation :** Mastère 2 Développement Mobile & IoT  
**Établissement :** Ynov  
**Année universitaire :** 2025-2026  
**Date de réalisation :** Janvier 2026

### 1.2 Problématique initiale
Dans un contexte de domotique de plus en plus présente dans les foyers, les utilisateurs de lampes connectées Philips Hue font face à plusieurs défis :
- Nécessité d'utiliser l'application officielle parfois complexe
- Manque de personnalisation dans l'interface de contrôle
- Besoin d'une solution légère et rapide pour le contrôle quotidien

## 2. Le besoin exprimé

### 2.1 Besoin utilisateur
Créer une application mobile simple et intuitive permettant de :
- Contrôler facilement ses lampes connectées Philips Hue
- Ajuster rapidement la luminosité et les couleurs
- Visualiser en temps réel les changements avant application
- Gérer plusieurs lampes individuellement

### 2.2 Besoin technique
- Application cross-platform (iOS et Android)
- Communication avec l'API locale Philips Hue
- Interface réactive et moderne
- Gestion robuste des erreurs réseau

### 2.3 Besoin pédagogique
- Démontrer la maîtrise de React Native
- Implémenter une communication avec des objets connectés (IoT)
- Appliquer les bonnes pratiques de développement mobile
- Produire une documentation professionnelle complète

## 3. La solution proposée : TheForbiddenLamp

### 3.1 Concept
TheForbiddenLamp est une application mobile minimaliste qui offre un contrôle direct et intuitif des lampes Philips Hue via leur API locale. Elle se concentre sur l'essentiel : allumer, éteindre, et ajuster les paramètres de couleur et luminosité.

### 3.2 Valeur ajoutée

#### Interface épurée
- Design minimaliste centré sur l'essentiel
- Sliders fluides et réactifs
- Prévisualisation en temps réel des couleurs

#### Performance
- Communication directe avec le bridge (pas de cloud)
- Feedback instantané sur l'interface
- Temps de réponse optimisé

#### Simplicité d'utilisation
- Scan automatique du réseau
- Connexion en un clic
- Contrôles intuitifs sans formation nécessaire

### 3.3 Différenciation
Contrairement aux applications existantes, TheForbiddenLamp :
- Se concentre sur la simplicité plutôt que la complexité
- Offre une prévisualisation couleur précise en hex
- Utilise uniquement l'API locale (pas de compte cloud requis)
- Propose une interface moderne et fluide en React Native

## 4. Réponse aux besoins

### 4.1 Réponse fonctionnelle

| Besoin | Solution apportée |
|--------|-------------------|
| Contrôle simple des lampes | Interface avec sliders intuitifs |
| Ajustement des couleurs | Contrôle HSB (Hue, Saturation, Brightness) |
| Visualisation en temps réel | Prévisualisation couleur avec code hex |
| Gestion multi-lampes | Liste de lampes avec contrôle individuel |
| Connexion facile | Auto-découverte du bridge sur le réseau |

### 4.2 Réponse technique

| Contrainte | Technologie utilisée |
|------------|---------------------|
| Cross-platform | React Native + Expo |
| Typage fort | TypeScript |
| Communication IoT | API REST Philips Hue |
| Navigation | Expo Router |
| Interface moderne | React Native Components + Slider |

### 4.3 Réponse aux contraintes

#### Contrainte réseau local
- Scan IP automatique (192.168.0.0/24)
- Détection du bridge via endpoint `/description.xml`
- Mode offline avec lampes mock

#### Contrainte de sécurité
- Authentification via l'API officielle Philips
- Communication locale uniquement
- Pas de stockage de données sensibles dans le cloud

#### Contrainte d'expérience utilisateur
- Feedback visuel immédiat lors des ajustements
- États de chargement clairs
- Gestion d'erreurs avec messages explicites