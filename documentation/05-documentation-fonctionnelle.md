# Documentation Fonctionnelle - TheForbiddenLamp

## 1. Présentation générale

### 1.1 Objectif de l'application
TheForbiddenLamp est une application mobile permettant de contrôler des lampes connectées Philips Hue depuis votre smartphone. Elle offre une interface simple et intuitive pour gérer l'éclairage de votre maison.

### 1.2 Public cible
- Propriétaires de lampes Philips Hue
- Utilisateurs recherchant une alternative légère à l'application officielle
- Personnes souhaitant un contrôle simple et rapide

### 1.3 Prérequis
- Bridge Philips Hue configuré sur le réseau local
- Lampes Philips Hue connectées au bridge
- Smartphone iOS (13.0+) ou Android (5.0+)
- Connexion Wi-Fi sur le même réseau que le bridge

## 2. Parcours utilisateur

### 2.1 Premier lancement

#### Étape 1 : Ouverture de l'application
![Écran d'accueil]
```
┌─────────────────────────────────┐
│ TheForbiddenLamp                │
│                                 │
│ ┌─────────────────────────────┐│
│ │     Scan Nearby             ││
│ └─────────────────────────────┘│
│                                 │
│ Aucune lampe détectée          │
│                                 │
└─────────────────────────────────┘
```

**État :** Application au repos, aucune lampe chargée.

**Action utilisateur :** Appuyer sur le bouton "Scan Nearby"

#### Étape 2 : Scan du réseau
```
┌─────────────────────────────────┐
│ TheForbiddenLamp                │
│                                 │
│ ┌─────────────────────────────┐│
│ │     Scanning...             ││
│ └─────────────────────────────┘│
│                                 │
│ Recherche du bridge Hue...     │
│                                 │
└─────────────────────────────────┘
```

**Processus :**
1. L'application scanne le réseau local (192.168.0.0/24)
2. Détecte le bridge Philips Hue
3. Demande l'authentification

**Durée estimée :** 3-5 secondes

#### Étape 3 : Authentification (premier usage uniquement)
```
┌─────────────────────────────────┐
│ Authentification requise        │
│                                 │
│ Veuillez appuyer sur le bouton  │
│ de votre bridge Philips Hue     │
│                                 │
│        [Image du bridge]        │
│            ↓                    │
│       Bouton à presser          │
│                                 │
│ Temps restant : 30s             │
└─────────────────────────────────┘
```

**Action utilisateur :**
1. Se rendre physiquement près du bridge
2. Appuyer sur le bouton rond au centre
3. Revenir à l'application

**Note :** Cette étape n'est nécessaire qu'au premier lancement. Le token d'authentification est conservé.

#### Étape 4 : Liste des lampes
```
┌─────────────────────────────────┐
│ TheForbiddenLamp                │
│                                 │
│ ┌─────────────────────────────┐ │
│ │     Scan Nearby             │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Hue Essential lamp 1        │ │
│ │ Not connected               │ │
│ │ ┌───────────────────────┐   │ │
│ │ │      Connect          │   │ │
│ │ └───────────────────────┘   │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Hue Essential lamp 2        │ │
│ │ Not connected               │ │
│ │ ┌───────────────────────┐   │ │
│ │ │      Connect          │   │ │
│ │ └───────────────────────┘   │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

**État :** Liste de toutes les lampes disponibles

**Actions possibles :**
- Appuyer sur "Connect" pour se connecter à une lampe
- Appuyer sur "Scan Nearby" pour actualiser la liste

### 2.2 Connexion à une lampe

#### Étape 1 : Sélection d'une lampe
**Action utilisateur :** Appuyer sur le bouton "Connect" d'une lampe

**Résultat :**
- La lampe passe en état "Connected"
- Navigation automatique vers l'écran de contrôle

#### Étape 2 : Écran de contrôle
```
┌─────────────────────────────────┐
│ ← Hue Essential lamp 1          │
│                                 │
│ Power              [ ON  ]      │
│                                 │
│ Brightness: 150                 │
│ ├──────●──────────────┤         │
│                                 │
│ Saturation: 200                 │
│ ├─────────●───────────┤         │
│                                 │
│ Hue: 25000                      │
│ ├──────────●──────────┤         │
│                                 │
│ Color Preview                   │
│ ┌─────────────────────────────┐ │
│ │         #FF8855           │ │
│ │     [Couleur affichée]      │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │       Disconnect            │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

**Éléments interactifs :**
1. **Bouton retour (←)** : Retour à la liste
2. **Switch Power** : Allumer/éteindre
3. **Slider Brightness** : Ajuster la luminosité
4. **Slider Saturation** : Ajuster la saturation
5. **Slider Hue** : Ajuster la teinte
6. **Preview** : Affichage de la couleur résultante
7. **Bouton Disconnect** : Se déconnecter de la lampe

### 2.3 Contrôle d'une lampe

#### Cas d'usage 1 : Allumer/Éteindre

**Étapes :**
1. Utilisateur appuie sur le switch "Power"
2. L'interface affiche immédiatement le nouvel état
3. La commande est envoyée au bridge
4. La lampe physique change d'état (~1 seconde)

**Feedback visuel :**
- Switch passe de OFF à ON (ou inverse)
- Les sliders deviennent actifs/inactifs selon l'état

#### Cas d'usage 2 : Ajuster la luminosité

**Étapes :**
1. Utilisateur déplace le slider "Brightness"
2. L'interface affiche immédiatement la nouvelle valeur
3. La prévisualisation couleur s'actualise en temps réel
4. À la fin du geste, la valeur est envoyée au bridge
5. La lampe physique change de luminosité

**Plage de valeurs :** 0-255
- 0 = Éteint (minimum)
- 255 = Luminosité maximale

**Feedback visuel :**
- Valeur numérique affichée au-dessus du slider
- Prévisualisation couleur mise à jour instantanément

#### Cas d'usage 3 : Changer la couleur

**Étapes :**
1. Utilisateur ajuste les sliders "Saturation" et "Hue"
2. L'interface calcule et affiche la couleur RGB résultante
3. La prévisualisation montre la couleur avec son code hex
4. À la fin de chaque geste, la valeur est envoyée au bridge
5. La lampe physique change de couleur

**Plages de valeurs :**
- **Saturation :** 0-255
  - 0 = Blanc pur (pas de couleur)
  - 255 = Couleur saturée au maximum
- **Hue :** 0-65535
  - 0 = Rouge
  - 10922 = Jaune
  - 21845 = Vert
  - 32768 = Cyan
  - 43690 = Bleu
  - 54613 = Magenta
  - 65535 = Rouge (boucle)

**Feedback visuel :**
- Valeurs numériques affichées
- Prévisualisation couleur avec code hex (#RRGGBB)

#### Cas d'usage 4 : Utiliser la prévisualisation

**Objectif :** Visualiser la couleur avant de l'appliquer à la lampe

**Fonctionnement :**
- La prévisualisation s'actualise en temps réel pendant le mouvement des sliders
- Affiche le code couleur hex (#RRGGBB)
- Permet de trouver la couleur exacte souhaitée

**Exemple :**
```
Brightness: 200
Saturation: 180
Hue: 25000

→ Prévisualisation: #FF8844 (Orange)
```

#### Cas d'usage 5 : Se déconnecter d'une lampe

**Étapes :**
1. Utilisateur appuie sur "Disconnect"
2. L'application retourne à la liste des lampes
3. La lampe redevient disponible pour connexion

**Résultat :**
- Retour à l'écran de liste
- La lampe affiche "Not connected"

### 2.4 Gestion multi-lampes

#### Scénario : Contrôler plusieurs lampes

**Étapes :**
1. Depuis la liste, connecter à la lampe 1
2. Ajuster les paramètres de la lampe 1
3. Appuyer sur "Disconnect"
4. Connecter à la lampe 2
5. Ajuster les paramètres de la lampe 2
6. etc.

**Note :** Une seule lampe à la fois peut être contrôlée en détail.

### 2.5 Actualisation de la liste

**Quand actualiser ?**
- Après ajout/retrait d'une lampe sur le bridge
- En cas de problème de connexion
- Pour vérifier l'état des lampes

**Comment ?**
1. Retourner à l'écran de liste
2. Appuyer sur "Scan Nearby"
3. Attendre la fin du scan (3-5 secondes)

## 3. Captures d'écran annotées

### 3.1 Écran de liste

```
┌─────────────────────────────────┐
│ TheForbiddenLamp            [1] │ [1] Titre de l'application
│                                 │
│ ┌─────────────────────────────┐ │
│ │     Scan Nearby         [2] │ │ [2] Bouton de scan réseau
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Hue Essential lamp 1    [3] │ │ [3] Nom de la lampe
│ │ Connected               [4] │ │ [4] État de connexion
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Hue Essential lamp 2    [5] │ │ [5] Nom de la lampe
│ │ Not connected           [6] │ │ [6] État non connecté
│ │ ┌───────────────────────┐   │ │
│ │ │      Connect      [7] │   │ │ [7] Bouton de connexion
│ │ └───────────────────────┘   │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Hue Essential lamp 3    [8] │ │ [8] Lampe supplémentaire
│ │ Not connected               │ │
│ │ ┌───────────────────────┐   │ │
│ │ │      Connect          │   │ │
│ │ └───────────────────────┘   │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

### 3.2 Écran de contrôle

```
┌─────────────────────────────────┐
│ ← Hue Essential lamp 1      [1] │ [1] Bouton retour + nom
│                                 │
│ Power              [●OFF]   [2] │ [2] Switch ON/OFF
│                                 │
│ Brightness: 150             [3] │ [3] Label + valeur
│ ├──────●──────────────┤     [4] │ [4] Slider de contrôle
│                                 │
│ Saturation: 200             [5] │ [5] Label + valeur
│ ├─────────●───────────┤     [6] │ [6] Slider saturation
│                                 │
│ Hue: 25000                  [7] │ [7] Label + valeur
│ ├──────────●──────────┤     [8] │ [8] Slider teinte
│                                 │
│ Color Preview               [9] │ [9] Titre prévisualisation
│ ┌─────────────────────────────┐ │
│ │         #FF8855      [10] │ │ [10] Code hex de couleur
│ │     [Couleur orange]   [11] │ │ [11] Aperçu visuel
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │       Disconnect       [12] │ │ [12] Bouton déconnexion
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

## 4. Fonctionnalités détaillées

### 4.1 Scan du réseau

**Déclenchement :** Bouton "Scan Nearby"

**Processus interne :**
1. Scan des IPs 192.168.0.1 à 192.168.0.255
2. Recherche du endpoint `/description.xml`
3. Authentification si nécessaire
4. Récupération de la liste des lampes
5. Affichage dans l'interface

**Indicateurs :**
- Bouton grisé pendant le scan
- Texte "Scanning..." affiché
- Durée : 3-5 secondes

**Résultat :**
- Liste des lampes actualisée
- Bouton redevient actif

### 4.2 Connexion à une lampe

**Déclenchement :** Bouton "Connect" sur une lampe

**Processus interne :**
1. Marque la lampe comme connectée
2. Actualise la liste
3. Navigation vers l'écran de contrôle

**Durée :** ~700ms

### 4.3 Contrôle en temps réel

**Principe :** Séparation entre affichage et application

**Affichage (instantané) :**
- Mise à jour de l'interface dès le mouvement du slider
- Calcul immédiat de la prévisualisation couleur
- Pas de délai perceptible

**Application (différé) :**
- Envoi de la commande à la fin du geste
- Durée de propagation : ~150-500ms
- La lampe physique change d'état

**Avantage :** Interface fluide sans latence perçue

### 4.4 Prévisualisation couleur

**Calcul :**
1. Conversion Hue Philips (0-65535) → degrés (0-360)
2. Normalisation Saturation et Brightness (0-255 → 0-1)
3. Conversion HSV → RGB
4. Conversion RGB → Hex

**Affichage :**
- Rectangle coloré de 64px de hauteur
- Code hex au centre
- Mise à jour en temps réel

**Exemple de conversion :**
```
Input:
  Brightness: 200
  Saturation: 180
  Hue: 25000

Calcul:
  H = (25000 / 65535) × 360 = 137.4°
  S = 180 / 255 = 0.706
  V = 200 / 255 = 0.784

RGB:
  R = 58, G = 200, B = 78

Hex: #3AC84E (Vert)
```

### 4.5 Gestion des erreurs

#### Erreur : Bridge non trouvé

**Symptôme :** Scan ne trouve aucune lampe

**Causes possibles :**
- Bridge éteint ou déconnecté
- Smartphone sur un réseau différent
- Firewall bloquant les requêtes

**Solution :**
- Vérifier que le bridge est allumé (LED bleu)
- Vérifier la connexion Wi-Fi
- Réessayer le scan

**Fallback :** Affichage de lampes mock pour démonstration

#### Erreur : Authentification échouée

**Symptôme :** Message "link button not pressed"

**Cause :** Bouton du bridge non appuyé dans les 30 secondes

**Solution :**
1. Réessayer le scan
2. Appuyer rapidement sur le bouton du bridge
3. Attendre la confirmation

#### Erreur : Lampe non joignable

**Symptôme :** Commande envoyée mais lampe ne répond pas

**Causes possibles :**
- Lampe éteinte physiquement
- Lampe hors de portée du bridge
- Problème réseau

**Solution :**
- Vérifier l'alimentation de la lampe
- Rapprocher la lampe du bridge
- Redémarrer le bridge

## 5. Conseils d'utilisation

### 5.1 Bonnes pratiques

**DO :**
- Scanner le réseau après ajout d'une nouvelle lampe
- Déconnecter les lampes non utilisées
- Utiliser la prévisualisation pour trouver la couleur exacte
- Appuyer sur le bouton du bridge dès la demande d'authentification

**DON'T :**
- Ne pas modifier rapidement plusieurs sliders en même temps
- Ne pas quitter l'écran pendant un changement en cours
- Ne pas éteindre les lampes physiquement (utiliser le switch)

### 5.2 Astuces

**Astuce 1 : Trouver une couleur blanche pure**
- Saturation à 0
- Brightness au niveau souhaité
- Hue n'a pas d'effet

**Astuce 2 : Couleurs vives**
- Saturation à 255 (maximum)
- Brightness à 200-255
- Ajuster Hue pour la teinte

**Astuce 3 : Lumière d'ambiance douce**
- Brightness à 50-100
- Saturation à 150-200
- Hue au choix selon ambiance

### 5.3 Raccourcis et gestes

| Geste | Action |
|-------|--------|
| Tap sur lampe (liste) | Connexion rapide |
| Swipe sur slider | Ajustement précis |
| Bouton retour système | Retour à la liste |
| Double tap sur preview | (Futur : copier code hex) |

## 6. Limitations connues

### 6.1 Limitations fonctionnelles

- ✗ Une seule lampe contrôlable à la fois
- ✗ Pas de contrôle de groupes
- ✗ Pas de scènes prédéfinies
- ✗ Pas de planification (timer)
- ✗ Pas de synchronisation musique

### 6.2 Limitations techniques

- ✗ Réseau local uniquement (pas de contrôle à distance)
- ✗ Pas de mise à jour automatique de l'état des lampes
- ✗ Scan limité au réseau 192.168.0.x
- ✗ Authentification manuelle au premier usage

### 6.3 Évolutions futures

Les limitations ci-dessus pourront être adressées dans les versions futures de l'application.

## 7. FAQ utilisateur

**Q : Pourquoi mes lampes n'apparaissent pas ?**
R : Vérifiez que votre smartphone est sur le même réseau Wi-Fi que le bridge Philips Hue. Appuyez sur "Scan Nearby" pour actualiser.

**Q : Dois-je appuyer sur le bouton du bridge à chaque fois ?**
R : Non, seulement au premier lancement de l'application. L'authentification est ensuite conservée.

**Q : La couleur de la prévisualisation ne correspond pas à ma lampe**
R : Cela peut être normal selon le modèle de lampe. Certaines lampes ont un gamut de couleurs limité.

**Q : Puis-je contrôler plusieurs lampes en même temps ?**
R : Non, dans la version actuelle, vous devez contrôler les lampes une par une.

**Q : L'application fonctionne-t-elle sans Internet ?**
R : Oui, l'application communique directement avec le bridge sur le réseau local, sans besoin d'Internet.

**Q : Comment déconnecter toutes les lampes rapidement ?**
R : Depuis la liste, vous pouvez fermer l'application. Les connexions sont gérées en session.

**Q : Puis-je utiliser l'application en dehors de chez moi ?**
R : Non, vous devez être connecté au même réseau Wi-Fi que votre bridge Philips Hue.

## 8. Glossaire

| Terme | Définition |
|-------|------------|
| Bridge | Dispositif central Philips Hue qui connecte les lampes au réseau |
| Brightness (Luminosité) | Intensité de la lumière (0-255) |
| Saturation | Pureté de la couleur (0 = blanc, 255 = couleur pure) |
| Hue (Teinte) | Position sur le cercle chromatique (0-65535) |
| Scan | Recherche automatique du bridge sur le réseau |
| Username | Token d'authentification pour communiquer avec l'API |
| Mock | Données de test utilisées en absence de bridge réel |
| Hex | Format de couleur hexadécimal (#RRGGBB) |
