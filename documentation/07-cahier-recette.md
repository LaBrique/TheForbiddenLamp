# Cahier de Recette - TheForbiddenLamp

## 1. Introduction

### 1.1 Objectif
Ce cahier de recette définit l'ensemble des tests à effectuer pour valider le bon fonctionnement de l'application TheForbiddenLamp avant sa mise en production.

### 1.2 Périmètre
- Tests fonctionnels de toutes les fonctionnalités
- Tests d'interface utilisateur
- Tests de performance
- Tests de sécurité
- Tests de compatibilité

### 1.3 Environnement de test

**Matériel requis :**
- Smartphone Android (API 21+) ou iPhone (iOS 13+)
- Bridge Philips Hue configuré
- Minimum 2 lampes Philips Hue connectées
- Routeur WiFi

**Configuration réseau :**
- Réseau local 192.168.0.x
- Bridge et smartphone sur le même réseau

### 1.4 Critères d'acceptation

| Niveau | Critère |
|--------|---------|
| ✅ Passé | Fonctionnalité opérationnelle sans erreur |
| ⚠️ Partiel | Fonctionnalité opérationnelle avec anomalies mineures |
| ❌ Échec | Fonctionnalité non opérationnelle ou erreur critique |

**Seuil d'acceptation :** 95% de tests passés (✅)

## 2. Tests fonctionnels

### 2.1 Module : Découverte et authentification

#### Test 001 : Scan du réseau - Bridge présent

**Objectif :** Vérifier que l'application détecte le bridge Philips Hue

**Prérequis :**
- Bridge Philips Hue allumé et connecté
- Smartphone sur le même réseau WiFi

**Étapes :**
1. Lancer l'application
2. Appuyer sur "Scan Nearby"
3. Attendre la fin du scan

**Résultat attendu :**
- Le scan s'effectue en 3-5 secondes
- Le bridge est détecté
- La liste des lampes s'affiche

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 002 : Scan du réseau - Bridge absent

**Objectif :** Vérifier le comportement en absence de bridge

**Prérequis :**
- Bridge éteint ou déconnecté
- Smartphone connecté au WiFi

**Étapes :**
1. Lancer l'application
2. Appuyer sur "Scan Nearby"
3. Attendre la fin du scan

**Résultat attendu :**
- Le scan s'effectue
- Affichage de lampes mock (données de test)
- Aucun crash

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 003 : Authentification premier usage

**Objectif :** Vérifier l'authentification initiale

**Prérequis :**
- Bridge détecté
- Première utilisation de l'application
- Accès physique au bridge

**Étapes :**
1. Scanner le réseau
2. Appuyer sur le bouton physique du bridge dans les 30 secondes
3. Attendre la confirmation

**Résultat attendu :**
- Message demandant d'appuyer sur le bouton
- Authentification réussie après appui
- Token obtenu et stocké

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 004 : Authentification - Bouton non appuyé

**Objectif :** Vérifier la gestion d'erreur d'authentification

**Prérequis :**
- Bridge détecté
- Ne PAS appuyer sur le bouton

**Étapes :**
1. Scanner le réseau
2. Attendre 30 secondes sans appuyer sur le bouton

**Résultat attendu :**
- Message d'erreur clair
- Possibilité de réessayer
- Aucun crash

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

### 2.2 Module : Gestion des lampes

#### Test 005 : Affichage de la liste des lampes

**Objectif :** Vérifier l'affichage correct de toutes les lampes

**Prérequis :**
- Bridge connecté et authentifié
- Au moins 2 lampes configurées

**Étapes :**
1. Scanner le réseau
2. Observer la liste affichée

**Résultat attendu :**
- Toutes les lampes sont affichées
- Nom correct pour chaque lampe
- État de connexion affiché
- Bouton "Connect" visible pour lampes non connectées

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 006 : Connexion à une lampe

**Objectif :** Vérifier la connexion à une lampe

**Prérequis :**
- Liste des lampes affichée
- Lampe non connectée sélectionnée

**Étapes :**
1. Appuyer sur "Connect" pour une lampe
2. Observer la navigation

**Résultat attendu :**
- Connexion établie en ~700ms
- Navigation vers l'écran de contrôle
- Nom de la lampe affiché en haut

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 007 : Déconnexion d'une lampe

**Objectif :** Vérifier la déconnexion d'une lampe

**Prérequis :**
- Écran de contrôle d'une lampe connectée

**Étapes :**
1. Appuyer sur "Disconnect"
2. Observer le retour à la liste

**Résultat attendu :**
- Retour immédiat à la liste
- Lampe affichée comme "Not connected"
- Bouton "Connect" de nouveau visible

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

### 2.3 Module : Contrôle des lampes

#### Test 008 : Allumer une lampe

**Objectif :** Vérifier l'allumage d'une lampe

**Prérequis :**
- Lampe connectée et éteinte
- Écran de contrôle affiché

**Étapes :**
1. Observer l'état du switch (OFF)
2. Appuyer sur le switch
3. Observer la lampe physique

**Résultat attendu :**
- Switch passe à ON immédiatement
- Lampe physique s'allume en ~1 seconde
- Sliders deviennent actifs

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 009 : Éteindre une lampe

**Objectif :** Vérifier l'extinction d'une lampe

**Prérequis :**
- Lampe connectée et allumée
- Écran de contrôle affiché

**Étapes :**
1. Observer l'état du switch (ON)
2. Appuyer sur le switch
3. Observer la lampe physique

**Résultat attendu :**
- Switch passe à OFF immédiatement
- Lampe physique s'éteint en ~1 seconde

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 010 : Réglage de la luminosité

**Objectif :** Vérifier le réglage de luminosité

**Prérequis :**
- Lampe allumée
- Écran de contrôle affiché

**Étapes :**
1. Déplacer le slider "Brightness" vers 50
2. Relâcher le slider
3. Observer la lampe physique

**Résultat attendu :**
- Valeur affichée change instantanément pendant le drag
- Prévisualisation s'actualise en temps réel
- Lampe physique change de luminosité à la fin du geste
- Délai < 500ms

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 011 : Réglage de la saturation

**Objectif :** Vérifier le réglage de saturation

**Prérequis :**
- Lampe allumée
- Écran de contrôle affiché

**Étapes :**
1. Déplacer le slider "Saturation" vers 200
2. Relâcher le slider
3. Observer la lampe physique

**Résultat attendu :**
- Valeur affichée change instantanément
- Prévisualisation couleur s'actualise
- Lampe physique change de saturation
- Valeur finale est un entier (pas de décimales)

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 012 : Réglage de la teinte (Hue)

**Objectif :** Vérifier le réglage de teinte

**Prérequis :**
- Lampe allumée avec saturation > 0
- Écran de contrôle affiché

**Étapes :**
1. Déplacer le slider "Hue" à différentes positions
2. Tester les valeurs : 0, 16383, 32768, 49152, 65535
3. Observer les changements de couleur

**Résultat attendu :**
- Prévisualisation change en temps réel
- Lampe passe par : Rouge → Jaune → Vert → Cyan → Bleu → Magenta → Rouge
- Valeurs entières uniquement (pas de floats)

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 013 : Prévisualisation couleur

**Objectif :** Vérifier la précision de la prévisualisation

**Prérequis :**
- Lampe allumée
- Écran de contrôle affiché

**Étapes :**
1. Régler Brightness=200, Saturation=180, Hue=25000
2. Observer la prévisualisation
3. Comparer avec la lampe physique

**Résultat attendu :**
- Code hex affiché (ex: #3AC84E)
- Rectangle coloré correspondant
- Couleur proche de la lampe physique
- Mise à jour instantanée pendant les ajustements

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 014 : Blanc pur (saturation 0)

**Objectif :** Vérifier la génération de blanc

**Prérequis :**
- Lampe allumée

**Étapes :**
1. Régler Saturation à 0
2. Régler Brightness à 200
3. Observer la couleur

**Résultat attendu :**
- Prévisualisation affiche du blanc/gris
- Hue n'a aucun effet
- Lampe affiche du blanc

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

### 2.4 Module : Cas limites

#### Test 015 : Valeurs minimales

**Objectif :** Tester les valeurs minimales

**Prérequis :**
- Lampe connectée

**Étapes :**
1. Régler Brightness à 0
2. Régler Saturation à 0
3. Régler Hue à 0

**Résultat attendu :**
- Valeurs acceptées
- Lampe à luminosité minimale
- Aucun crash

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 016 : Valeurs maximales

**Objectif :** Tester les valeurs maximales

**Prérequis :**
- Lampe connectée

**Étapes :**
1. Régler Brightness à 255
2. Régler Saturation à 255
3. Régler Hue à 65535

**Résultat attendu :**
- Valeurs acceptées
- Lampe à luminosité maximale
- Couleur saturée
- Aucun crash

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 017 : Changements rapides

**Objectif :** Tester la réactivité lors de changements rapides

**Prérequis :**
- Lampe connectée

**Étapes :**
1. Déplacer rapidement les sliders plusieurs fois
2. Effectuer des changements rapides ON/OFF
3. Observer le comportement

**Résultat attendu :**
- Interface reste fluide
- Pas de lag perceptible
- Lampe finit par converger vers la dernière valeur
- Aucun crash

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 018 : Perte de connexion réseau

**Objectif :** Tester le comportement en cas de perte réseau

**Prérequis :**
- Lampe connectée

**Étapes :**
1. Désactiver le WiFi du smartphone
2. Essayer de changer un paramètre
3. Réactiver le WiFi

**Résultat attendu :**
- Message d'erreur ou timeout
- Aucun crash
- Reconnexion possible après rétablissement

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

## 3. Tests d'interface utilisateur

### 3.1 Design et ergonomie

#### Test 019 : Lisibilité des textes

**Objectif :** Vérifier la lisibilité

**Étapes :**
1. Parcourir tous les écrans
2. Vérifier tous les textes

**Résultat attendu :**
- Textes lisibles et contrastés
- Taille de police appropriée
- Pas de texte tronqué
- Labels clairs

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 020 : Disposition des éléments

**Objectif :** Vérifier l'alignement et l'espacement

**Étapes :**
1. Observer la disposition des éléments
2. Vérifier les marges et espacements

**Résultat attendu :**
- Éléments correctement alignés
- Espacements cohérents
- Pas de chevauchement
- Design harmonieux

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 021 : Feedback visuel

**Objectif :** Vérifier les retours visuels

**Étapes :**
1. Appuyer sur tous les boutons
2. Interagir avec tous les sliders
3. Observer les feedbacks

**Résultat attendu :**
- Boutons réagissent au toucher
- Sliders fluides
- Changements visuels clairs
- Indicateurs de chargement présents

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

### 3.2 Navigation

#### Test 022 : Navigation avant

**Objectif :** Tester la navigation entre écrans

**Étapes :**
1. Liste → Sélection lampe → Écran contrôle
2. Vérifier la fluidité

**Résultat attendu :**
- Transition fluide
- Aucun délai perceptible
- Écran de destination correct

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 023 : Navigation arrière (bouton app)

**Objectif :** Tester le bouton retour de l'application

**Étapes :**
1. Depuis l'écran de contrôle, appuyer sur la flèche retour
2. Observer le retour à la liste

**Résultat attendu :**
- Retour immédiat à la liste
- État de la liste préservé
- Aucune perte de données

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 024 : Navigation arrière (bouton système)

**Objectif :** Tester le bouton retour système

**Étapes :**
1. Depuis l'écran de contrôle, utiliser le bouton retour du système
2. Observer le comportement

**Résultat attendu :**
- Retour à la liste ou fermeture de l'app (selon contexte)
- Aucun crash

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

## 4. Tests de performance

#### Test 025 : Temps de scan réseau

**Objectif :** Mesurer le temps de scan

**Étapes :**
1. Chronométrer le scan du réseau
2. Répéter 3 fois

**Résultat attendu :**
- Temps moyen : 3-5 secondes
- Temps maximum : < 10 secondes

**Résultats obtenus :**
- Essai 1 : _____ secondes
- Essai 2 : _____ secondes
- Essai 3 : _____ secondes
- Moyenne : _____ secondes

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 026 : Fluidité de l'interface

**Objectif :** Vérifier la fluidité (60 FPS)

**Étapes :**
1. Déplacer rapidement les sliders
2. Naviguer entre écrans
3. Observer la fluidité

**Résultat attendu :**
- Interface fluide sans saccades
- Sliders réactifs
- Aucun freeze

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 027 : Temps de réponse lampe

**Objectif :** Mesurer le temps de réponse

**Étapes :**
1. Chronométrer le changement d'état (ON→OFF)
2. Chronométrer le changement de couleur
3. Répéter plusieurs fois

**Résultat attendu :**
- Temps ON/OFF : < 1 seconde
- Temps changement couleur : < 500ms

**Résultats obtenus :**
- ON/OFF : _____ ms
- Couleur : _____ ms

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 028 : Consommation mémoire

**Objectif :** Vérifier l'utilisation mémoire

**Étapes :**
1. Ouvrir l'application
2. Utiliser pendant 10 minutes
3. Monitorer la mémoire

**Résultat attendu :**
- Pas de fuite mémoire
- Consommation stable
- < 100 MB de RAM

**Résultat obtenu :** _____ MB

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

## 5. Tests de compatibilité

#### Test 029 : Android - Version minimum (API 21)

**Objectif :** Tester sur Android 5.0

**Appareil testé :** _____________

**Résultat attendu :**
- Application s'installe
- Toutes les fonctions opérationnelles
- Performance acceptable

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 030 : Android - Version récente

**Objectif :** Tester sur Android récent

**Appareil testé :** _____________  
**Version Android :** _____________

**Résultat attendu :**
- Application s'installe
- Toutes les fonctions opérationnelles
- Performance optimale

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 031 : iOS - Version minimum (13.0)

**Objectif :** Tester sur iOS 13

**Appareil testé :** _____________

**Résultat attendu :**
- Application s'installe
- Toutes les fonctions opérationnelles
- Performance acceptable

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 032 : iOS - Version récente

**Objectif :** Tester sur iOS récent

**Appareil testé :** _____________  
**Version iOS :** _____________

**Résultat attendu :**
- Application s'installe
- Toutes les fonctions opérationnelles
- Performance optimale

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 033 : Différentes tailles d'écran

**Objectif :** Tester sur différentes tailles

**Appareils testés :**
1. Petit écran (< 5") : _____________
2. Moyen (5-6") : _____________
3. Grand (> 6") : _____________

**Résultat attendu :**
- Interface adaptée à chaque taille
- Pas d'éléments hors écran
- Lisibilité préservée

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

## 6. Tests de sécurité

#### Test 034 : Authentification requise

**Objectif :** Vérifier que l'authentification est obligatoire

**Étapes :**
1. Tenter d'accéder sans authentification
2. Observer le comportement

**Résultat attendu :**
- Accès refusé sans token
- Message demandant l'authentification

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 035 : Validation des entrées

**Objectif :** Vérifier la validation des valeurs

**Étapes :**
1. Tenter d'envoyer des valeurs hors limites (si possible)
2. Observer la gestion

**Résultat attendu :**
- Valeurs clampées aux limites
- Aucune erreur système
- Valeurs entières uniquement

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

#### Test 036 : Gestion des erreurs réseau

**Objectif :** Vérifier la sécurité en cas d'erreur

**Étapes :**
1. Provoquer des erreurs réseau
2. Observer les messages d'erreur

**Résultat attendu :**
- Messages d'erreur génériques (pas de détails sensibles)
- Aucune fuite d'information
- Fallback sécurisé

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

## 7. Tests de régression

#### Test 037 : Cycle complet utilisateur

**Objectif :** Tester le parcours complet

**Étapes :**
1. Lancer l'app
2. Scanner le réseau
3. Connecter à une lampe
4. Modifier tous les paramètres
5. Déconnecter
6. Fermer l'app
7. Relancer et répéter

**Résultat attendu :**
- Parcours fluide sans erreur
- Toutes les fonctions opérationnelles
- Aucun crash

**Résultat obtenu :** _____________

**Statut :** ☐ ✅ Passé  ☐ ⚠️ Partiel  ☐ ❌ Échec

---

## 8. Synthèse des tests

### 8.1 Récapitulatif

**Total des tests :** 37

| Statut | Nombre | Pourcentage |
|--------|--------|-------------|
| ✅ Passé | _____ | _____% |
| ⚠️ Partiel | _____ | _____% |
| ❌ Échec | _____ | _____% |

**Taux de réussite :** _____% (Objectif : ≥ 95%)

### 8.2 Anomalies détectées

| ID | Sévérité | Description | Statut |
|----|----------|-------------|--------|
| | ☐ Critique ☐ Majeure ☐ Mineure | | ☐ Ouvert ☐ Corrigé |
| | ☐ Critique ☐ Majeure ☐ Mineure | | ☐ Ouvert ☐ Corrigé |
| | ☐ Critique ☐ Majeure ☐ Mineure | | ☐ Ouvert ☐ Corrigé |

### 8.3 Recommandations

**Corrections prioritaires :**
- _____________
- _____________

**Améliorations suggérées :**
- _____________
- _____________

### 8.4 Validation finale

**Application validée pour la production :** ☐ Oui  ☐ Non

**Commentaires :** _____________________________________________

**Date de validation :** _______________

**Validé par :** _______________

**Signature :** _______________
