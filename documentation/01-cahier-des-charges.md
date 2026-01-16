# Cahier des Charges - TheForbiddenLamp

## 1. Présentation du projet

**Nom du projet :** TheForbiddenLamp  
**Type :** Application mobile de contrôle de lampes connectées  
**Plateforme :** iOS et Android (React Native / Expo)  
**Contexte :** Projet pédagogique - Mastère 2 Développement Mobile & IoT  
**Date :** Janvier 2026

## 2. Objectifs du projet

### 2.1 Objectif principal
Développer une application mobile permettant de contrôler des lampes connectées Philips Hue via leur API locale, offrant une interface intuitive pour gérer l'éclairage intelligent.

### 2.2 Objectifs secondaires
- Permettre la découverte automatique du bridge Philips Hue sur le réseau local
- Offrir un contrôle complet des paramètres de lumière (luminosité, teinte, saturation)
- Fournir une prévisualisation en temps réel des couleurs
- Assurer une expérience utilisateur fluide et réactive

## 3. Périmètre fonctionnel

### 3.1 Fonctionnalités principales

#### 3.1.1 Découverte et connexion
- Scan automatique du réseau local pour détecter le bridge Philips Hue
- Authentification via l'API Philips Hue
- Gestion de la connexion/déconnexion aux lampes

#### 3.1.2 Gestion des lampes
- Affichage de la liste des lampes disponibles
- Visualisation de l'état de chaque lampe (allumée/éteinte, connectée/déconnectée)
- Connexion/déconnexion individuelle aux lampes

#### 3.1.3 Contrôle des paramètres
- Allumage/extinction via interrupteur tactile
- Réglage de la luminosité (0-255)
- Réglage de la saturation (0-255)
- Réglage de la teinte (0-65535, norme Philips Hue)
- Prévisualisation en temps réel de la couleur résultante

### 3.2 Fonctionnalités techniques

#### 3.2.1 Communication réseau
- Découverte du bridge via scan IP (192.168.0.0/24)
- Communication HTTP avec l'API REST Philips Hue
- Gestion des erreurs de connexion
- Mode hors-ligne avec données de mock

#### 3.2.2 Interface utilisateur
- Navigation par écrans (liste → détail)
- Sliders interactifs avec feedback visuel immédiat
- Palette de couleurs RGB calculée dynamiquement
- Design responsive et moderne

## 4. Contraintes techniques

### 4.1 Environnement de développement
- **Framework :** React Native avec Expo
- **Langage :** TypeScript
- **Gestionnaire de paquets :** npm/yarn
- **Contrôle de version :** Git

### 4.2 Compatibilité
- **iOS :** Version 13.0 minimum
- **Android :** API Level 21 (Android 5.0) minimum
- **Bridge Philips Hue :** API v2 compatible

### 4.3 Contraintes réseau
- Nécessite un réseau local Wi-Fi
- L'application et le bridge doivent être sur le même réseau
- Pas de connexion Internet requise (API locale uniquement)

### 4.4 Dépendances principales
- `expo-router` : Navigation
- `@react-native-community/slider` : Composants de contrôle
- `react-native` : Framework mobile

## 5. Exigences non fonctionnelles

### 5.1 Performance
- Temps de réponse de l'interface < 100ms
- Temps de scan du réseau < 5 secondes
- Mise à jour de l'état des lampes en temps réel

### 5.2 Ergonomie
- Interface intuitive ne nécessitant pas de formation
- Feedback visuel pour chaque action
- Messages d'erreur clairs et explicites

### 5.3 Sécurité
- Stockage sécurisé des identifiants de connexion
- Communication locale uniquement (pas de cloud)
- Respect des standards de sécurité Philips Hue

### 5.4 Maintenabilité
- Code TypeScript typé
- Architecture modulaire
- Séparation des responsabilités (services/composants)
- Documentation inline

## 6. Livrables attendus

### 6.1 Application
- Application mobile compilée pour iOS et Android
- Code source complet et documenté
- Fichiers de configuration

### 6.2 Documentation
- Documentation technique complète
- Documentation fonctionnelle
- Guide d'utilisation
- Documentation de sécurité
- Cahier de recette

### 6.3 Documents légaux
- Conditions Générales d'Utilisation
- Mentions légales
- Politique de confidentialité