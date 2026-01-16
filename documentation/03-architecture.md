# Architecture Fonctionnelle et Technique - TheForbiddenLamp

## 1. Architecture fonctionnelle

### 1.1 Vue d'ensemble

```
┌─────────────────────────────────────────────────────────────┐
│                     Application Mobile                      │
│                    TheForbiddenLamp                         │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ API REST HTTP
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Philips Hue Bridge                       │
│                    (Réseau local WiFi)                      │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Lampe 1    │    │   Lampe 2    │    │   Lampe 3    │
│ Philips Hue  │    │ Philips Hue  │    │ Philips Hue  │
└──────────────┘    └──────────────┘    └──────────────┘
```

### 1.2 Modules fonctionnels

#### Module 1 : Découverte et Authentification
**Objectif :** Établir la connexion avec le bridge Philips Hue

**Fonctionnalités :**
- Scan du réseau local (plage 192.168.0.0/24)
- Détection du bridge via `/description.xml`
- Authentification via appui sur le bouton physique du bridge
- Récupération du username (token d'authentification)

**Acteurs :**
- Utilisateur
- Application mobile
- Bridge Philips Hue

**Flux principal :**
1. L'application scanne le réseau local
2. Détecte le bridge à une IP spécifique
3. Demande un username via POST `/api`
4. L'utilisateur appuie sur le bouton du bridge
5. Le bridge retourne un username
6. L'application stocke le username pour les requêtes futures

#### Module 2 : Gestion des lampes
**Objectif :** Lister et gérer les lampes disponibles

**Fonctionnalités :**
- Récupération de la liste des lampes
- Affichage du nom, type et état de chaque lampe
- Connexion/déconnexion à une lampe
- Navigation vers l'écran de contrôle

**Acteurs :**
- Utilisateur
- Application mobile
- API Philips Hue

**Flux principal :**
1. L'application demande la liste via GET `/api/{username}/lights`
2. L'API retourne un objet JSON avec toutes les lampes
3. L'application affiche chaque lampe avec son état
4. L'utilisateur sélectionne une lampe
5. Navigation vers l'écran de contrôle

#### Module 3 : Contrôle des lampes
**Objectif :** Contrôler les paramètres d'une lampe

**Fonctionnalités :**
- Allumage/extinction (ON/OFF)
- Réglage de la luminosité (0-255)
- Réglage de la saturation (0-255)
- Réglage de la teinte (0-65535)
- Prévisualisation couleur en temps réel
- Déconnexion de la lampe

**Acteurs :**
- Utilisateur
- Application mobile
- API Philips Hue
- Lampe physique

**Flux principal :**
1. L'utilisateur ajuste un slider
2. L'interface affiche immédiatement le changement
3. À la fin du geste, l'application envoie la valeur via PUT `/api/{username}/lights/{id}/state`
4. L'API met à jour l'état de la lampe
5. La lampe physique change d'état

### 1.3 Diagramme de cas d'utilisation

```
┌─────────────────┐
│                 │
│  Utilisateur    │
│                 │
└────────┬────────┘
         │
         │  ┌─────────────────────────────────────────┐
         │  │                                         │
         ├──┤ Scanner le réseau                       │
         │  │                                         │
         │  └─────────────────────────────────────────┘
         │
         │  ┌─────────────────────────────────────────┐
         │  │                                         │
         ├──┤ Voir la liste des lampes                │
         │  │                                         │
         │  └─────────────────────────────────────────┘
         │
         │  ┌─────────────────────────────────────────┐
         │  │                                         │
         ├──┤ Se connecter à une lampe                │
         │  │                                         │
         │  └─────────────────────────────────────────┘
         │
         │  ┌─────────────────────────────────────────┐
         │  │                                         │
         ├──┤ Allumer/Éteindre une lampe              │
         │  │                                         │
         │  └─────────────────────────────────────────┘
         │
         │  ┌─────────────────────────────────────────┐
         │  │                                         │
         ├──┤ Ajuster la luminosité                   │
         │  │                                         │
         │  └─────────────────────────────────────────┘
         │
         │  ┌─────────────────────────────────────────┐
         │  │                                         │
         ├──┤ Ajuster la saturation                   │
         │  │                                         │
         │  └─────────────────────────────────────────┘
         │
         │  ┌─────────────────────────────────────────┐
         │  │                                         │
         ├──┤ Ajuster la teinte                       │
         │  │                                         │
         │  └─────────────────────────────────────────┘
         │
         │  ┌─────────────────────────────────────────┐
         │  │                                         │
         └──┤ Prévisualiser la couleur                │
            │                                         │
            └─────────────────────────────────────────┘
```

## 2. Architecture technique

### 2.1 Architecture applicative en couches

```
┌───────────────────────────────────────────────────────────┐
│                   COUCHE PRÉSENTATION                     │
│  ┌─────────────────┐  ┌─────────────────┐                 │
│  │  index.tsx      │  │  lamp/[id].tsx  │                 │
│  │  (Liste lampes) │  │  (Contrôle)     │                 │
│  └─────────────────┘  └─────────────────┘                 │
│           React Native Components + TypeScript            │
└───────────────────────────────────────────────────────────┘
                            │
                            ▼
┌───────────────────────────────────────────────────────────┐
│                    COUCHE MÉTIER                          │
│  ┌─────────────────────────────────────────────────────┐  │
│  │             lampService.ts                          │  │
│  │  - scanNearby()                                     │  │
│  │  - connectToLamp()                                  │  │
│  │  - getLamp()                                        │  │
│  │  - setOn() / setBrightness() / setHue() / setSat()  │  │
│  │  - updateState()                                    │  │
│  └─────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────┘
                            │
                            ▼
┌───────────────────────────────────────────────────────────┐
│                  COUCHE DONNÉES                           │
│  ┌─────────────────┐  ┌─────────────────────────────┐     │
│  │  API Philips    │  │  initial_lamps.json         │     │
│  │  Hue (REST)     │  │  (Données mock)             │     │
│  └─────────────────┘  └─────────────────────────────┘     │
└───────────────────────────────────────────────────────────┘
```

### 2.2 Stack technologique détaillée

#### 2.2.1 Frontend (React Native)

| Composant | Technologie | Version | Rôle |
|-----------|-------------|---------|------|
| Framework UI | React Native | Latest | Rendu interface cross-platform |
| Langage | TypeScript | 5.x | Typage fort, sécurité du code |
| Navigation | Expo Router | 4.x | Routing file-based |
| État local | React Hooks | 18.x | useState, useEffect |
| Composants UI | React Native Core | Latest | View, Text, Pressable, Switch |
| Slider | @react-native-community/slider | Latest | Contrôles de valeurs |

#### 2.2.2 Backend/Services

| Composant | Technologie | Rôle |
|-----------|-------------|------|
| Service métier | TypeScript | Logique de communication avec API |
| Communication | Fetch API | Requêtes HTTP REST |
| Format données | JSON | Échange de données |

#### 2.2.3 Infrastructure

| Composant | Technologie | Rôle |
|-----------|-------------|------|
| Build tool | Expo CLI | Compilation et build |
| Package manager | npm/yarn | Gestion dépendances |
| Plateforme cible | iOS + Android | Déploiement |

### 2.3 Flux de données détaillés

#### 2.3.1 Flux de connexion initiale

```
[App Start]
    │
    ▼
[Appel scanNearby()]
    │
    ├──→ [findBridge()]
    │       │
    │       ├──→ Scan 192.168.0.1-255
    │       │
    │       └──→ Détection via /description.xml
    │
    ├──→ [getUsername()]
    │       │
    │       ├──→ POST /api {devicetype}
    │       │
    │       └──→ Retour {username}
    │
    └──→ [GET /api/{username}/lights]
            │
            └──→ Mapping lampes
                    │
                    └──→ setLamps(mappedLamps)
```

#### 2.3.2 Flux de mise à jour d'une lampe

```
[User ajuste slider]
    │
    ▼
[onValueChange(v)]
    │
    └──→ setLocalValue(Math.round(v))  ← Mise à jour UI instantanée
            │
[User relâche slider]
    │
    ▼
[onSlidingComplete(v)]
    │
    └──→ setValue(id, Math.round(v))
            │
            ├──→ Mise à jour locale lamps[]
            │
            └──→ [updateState(id)]
                    │
                    └──→ PUT /api/{username}/lights/{id}/state
                            │
                            └──→ Bridge applique changement
                                    │
                                    └──→ Lampe physique change
```

### 2.4 Performance et optimisations

#### 2.4.1 Optimisations implémentées

1. **État local pour UI réactive**
   - Les sliders mettent à jour l'état local immédiatement
   - L'API n'est appelée qu'à la fin du geste (onSlidingComplete)

2. **Parallélisation du scan réseau**
   - 256 requêtes en parallèle avec Promise.any()
   - Retour dès la première réponse positive

3. **Debouncing implicite**
   - onSlidingComplete ne déclenche qu'une fois par geste

4. **Mise en cache**
   - username et bridge IP stockés en mémoire
   - Liste des lampes mise en cache

#### 2.4.2 Points d'amélioration potentiels

- Implémentation d'un throttle pour les mises à jour fréquentes
- WebSocket pour les mises à jour en temps réel
- Mise en cache persistante (AsyncStorage)
- Optimisation du bundle avec tree-shaking

### 2.9 Diagramme de séquence : Modification de couleur

```
Utilisateur    UI (Slider)    lampService    API Hue    Lampe
    │              │              │            │          │
    │──drag───────>│              │            │          │
    │              │              │            │          │
    │              │─setValue()──>│            │          │
    │              │  (local)     │            │          │
    │              │<─UI update───│            │          │
    │              │              │            │          │
    │──release────>│              │            │          │
    │              │              │            │          │
    │              │─onComplete──>│            │          │
    │              │              │            │          │
    │              │              │──PUT──────>│          │
    │              │              │  /state    │          │
    │              │              │            │──change─>│
    │              │              │            │          │
    │              │              │<───200 OK──│          │
    │              │<─updated─────│            │          │
    │<─feedback────│              │            │          │
```

## 3. Conclusion technique

L'architecture de TheForbiddenLamp repose sur une séparation claire des responsabilités :
- **Présentation** : React Native components
- **Métier** : lampService.ts
- **Données** : API REST Philips Hue

Cette architecture modulaire facilite la maintenance, les tests et les évolutions futures tout en garantissant des performances optimales et une expérience utilisateur fluide.
