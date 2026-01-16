# Documentation Technique - TheForbiddenLamp

## 1. Structure du projet

### 1.1 Arborescence complète

```
TheForbiddenLamp/
├── app/
│   ├── _layout.tsx                 # Layout racine de l'application
│   ├── index.tsx                   # Écran liste des lampes
│   ├── lamp/
│   │   └── [id].tsx               # Écran de contrôle d'une lampe
│   └── services/
│       ├── lampService.ts         # Service de communication API
│       └── initial_lamps.json     # Données mock pour tests
├── app-example/                    # Exemples Expo (référence)
├── components/                     # Composants réutilisables
├── assets/
│   └── images/                    # Ressources images
├── android/                        # Code natif Android
│   ├── app/
│   │   └── src/main/
│   │       ├── AndroidManifest.xml
│   │       ├── java/com/theforbiddenlamp/
│   │       │   └── app/
│   │       │       ├── MainActivity.kt
│   │       │       └── MainApplication.kt
│   │       └── res/               # Ressources Android
│   ├── build.gradle
│   └── gradle.properties
├── documentation/                  # Documentation du projet
│   ├── 01-cahier-des-charges.md
│   ├── 02-presentation-projet.md
│   ├── 03-architecture.md
│   └── ...
├── app.json                        # Configuration Expo
├── package.json                    # Dépendances npm
├── tsconfig.json                   # Configuration TypeScript
├── eslint.config.js               # Configuration ESLint
└── README.md                       # Documentation principale
```

### 1.2 Fichiers principaux

| Fichier | Rôle | Technologies |
|---------|------|--------------|
| `app/_layout.tsx` | Layout racine, configuration de navigation | Expo Router, React Native |
| `app/index.tsx` | Écran d'accueil avec liste des lampes | React Native, TypeScript |
| `app/lamp/[id].tsx` | Écran de contrôle détaillé d'une lampe | React Native, Slider |
| `app/services/lampService.ts` | Logique métier et communication API | TypeScript, Fetch API |
| `app/services/initial_lamps.json` | Données mock pour développement | JSON |

## 2. Code source détaillé

### 2.1 Service lampService.ts

#### 2.1.1 Type de données principal

```typescript
export type Lamp = {
  id: string;
  name: string;
  type: string;
  modelid: string;
  manufacturername: string;
  productname: string;
  uniqueid: string;
  swversion: string;
  swconfigid: string;
  productid: string;
  state: {
    on: boolean;
    bri: number;        // Brightness: 0-255
    hue: number;        // Hue: 0-65535 (Philips format)
    sat: number;        // Saturation: 0-255
    effect: string;
    xy: [number, number];
    ct: number;
    alert: string;
    colormode: string;
    mode: string;
    reachable: boolean;
  };
  swupdate: {
    state: string;
    lastinstall: string;
  };
  capabilities: {
    certified: boolean;
    control: {
      mindimlevel: number;
      maxlumen: number;
      colorgamuttype: string;
      colorgamut: [[number, number], [number, number], [number, number]];
      ct: { min: number; max: number; };
    };
    streaming: {
      renderer: boolean;
      proxy: boolean;
    };
  };
  config: {
    archetype: string;
    function: string;
    direction: string;
    startup: {
      mode: string;
      configured: boolean;
    };
  };
  connected?: boolean;
};
```

#### 2.1.2 Fonction de découverte du bridge

```typescript
function findBridge() {
  let race = [];
  
  // Scan de toutes les IPs du réseau 192.168.0.x
  for (let i = 0; i <= 255; i++) {
    let ip = `192.168.0.${i}`;
    race.push(
      fetch(`http://${ip}/description.xml`, {
        method: "GET"
      })
      .then((res) => {
        if (res.status == 200) {
          bridge = ip;  // Sauvegarde de l'IP du bridge
        }
      })
      .catch(e => {
        // Ignorer les erreurs (IP non existantes)
      })
    );
  }
  
  // Retourne dès qu'un bridge est trouvé
  return Promise.any(race);
}
```

**Points techniques :**
- Scan parallèle de 256 IPs
- `Promise.any()` retourne dès la première réponse positive
- Silencieux sur les erreurs (IPs non existantes)
- Optimisé pour la vitesse

#### 2.1.3 Authentification

```typescript
async function getUsername() {
  if (!bridge) {
    await findBridge();
  }
  
  const res = await fetch(`http://${bridge}/api`, {
    method: "POST",
    body: JSON.stringify({
      devicetype: "my_hue_app#mobile"
    })
  });
  
  const json = await res.json();
  return json[0].success.username;
}
```

**Prérequis :**
- Le bouton physique du bridge doit être appuyé dans les 30 secondes
- Retourne un username (token) à conserver pour toutes les requêtes futures

#### 2.1.4 Récupération des lampes

```typescript
export async function scanNearby(): Promise<Lamp[]> {
  if (!bridge || !username) {
    username = await getUsername();
    console.log(username);
  }
  
  try {
    console.log("try: " + bridge + "|" + username);
    const res = await fetch(`http://${bridge}/api/${username}/lights`, {
      method: "GET"
    });
    const lights = await res.json();
    
    // Transformation de l'objet en tableau avec ajout de l'ID
    lamps = Object.entries(lights).map(([id, l]: [string, any]) => ({
      ...l,
      id,
    }));
  } catch {
    console.log("catch lamps");
    // Fallback sur données mock en cas d'erreur
    lamps = INITIAL_LAMPS.map(l => ({...l}));
  }
  
  return lamps;
}
```

**Gestion d'erreur :**
- Try-catch pour gérer les problèmes réseau
- Fallback sur données mock (INITIAL_LAMPS)
- Permet le développement sans matériel physique

#### 2.1.5 Mise à jour de l'état d'une lampe

```typescript
export async function updateState(id: string): Promise<Lamp> {
  await wait(150);
  const lamp = lamps.find(l => l.id === id);
  if (!lamp) throw new Error("Lamp not found");
  
  try {
    const res = await fetch(
      `http://${bridge}/api/${username}/lights/${id}/state`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(lamp.state)
      }
    );
  } catch (e) {
    console.log(e);
  }
  
  return { ...lamp };
}
```

**Paramètres envoyés :**
```json
{
  "on": true,
  "bri": 200,
  "hue": 25000,
  "sat": 150
}
```

#### 2.1.6 Fonctions de contrôle individuelles

```typescript
export async function setOn(id: string, on: boolean): Promise<Lamp> {
  await wait(150);
  const lamp = lamps.find(l => l.id === id);
  if (!lamp) throw new Error("Lamp not found");
  lamp.state.on = on;
  return { ...lamp };
}

export async function setBrightness(id: string, brightness: number): Promise<Lamp> {
  await wait(150);
  const lamp = lamps.find(l => l.id === id);
  if (!lamp) throw new Error("Lamp not found");
  lamp.state.bri = Math.max(0, Math.min(255, Math.round(brightness)));
  return { ...lamp };
}

export async function setHue(id: string, hue: number): Promise<Lamp> {
  await wait(150);
  const lamp = lamps.find(l => l.id === id);
  if (!lamp) throw new Error("Lamp not found");
  lamp.state.hue = Math.round(hue);
  return { ...lamp };
}

export async function setSat(id: string, sat: number): Promise<Lamp> {
  await wait(150);
  const lamp = lamps.find(l => l.id === id);
  if (!lamp) throw new Error("Lamp not found");
  lamp.state.sat = Math.round(sat);
  return { ...lamp };
}
```

**Validation des données :**
- `Math.round()` pour assurer des entiers
- `Math.max/min` pour brightness (clamp 0-255)
- Vérification d'existence de la lampe

### 2.2 Écran de contrôle lamp/[id].tsx

#### 2.2.1 Gestion de l'état local

```typescript
export default function LampControl() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const id = String(params.id ?? "");
  const [lamp, setLamp] = useState<Lamp | null>(null);

  // État local pour feedback immédiat
  const [localBrightness, setLocalBrightness] = useState<number>(0);
  const [localHue, setLocalHue] = useState<number>(0);
  const [localSat, setLocalSat] = useState<number>(0);
```

**Pourquoi un état local ?**
- Feedback immédiat lors du mouvement du slider
- Évite les appels API pendant le drag
- L'API n'est appelée qu'à la fin du geste

#### 2.2.2 Chargement initial

```typescript
useEffect(() => {
  let mounted = true;
  
  async function load() {
    try {
      const lamp = await getLamp(id);
      if (mounted) {
        setLamp(lamp);
        setLocalBrightness(lamp.state.bri ?? 0);
        setLocalHue(lamp.state.hue ?? 0);
        setLocalSat(lamp.state.sat ?? 0);
      }
    } catch (e) {
      console.warn(e);
    }
  }
  
  load();
  
  return () => {
    mounted = false;  // Évite les updates après unmount
  };
}, [id]);
```

**Pattern cleanup :**
- Variable `mounted` pour éviter les memory leaks
- Nettoyage dans le return de useEffect

#### 2.2.3 Handlers de mise à jour

```typescript
async function onBrightnessComplete(value: number) {
  try {
    const updated = await setBrightness(id, Math.round(value));
    setLamp(updated);
    setLocalBrightness(updated.state.bri ?? Math.round(value));
    updateState(id);  // Envoi à l'API
  } finally {
  }
}

async function onHueComplete(hue: number) {
  try {
    const updated = await setHue(id, Math.round(hue));
    setLamp(updated);
    updateState(id);
  } finally {
  }
}

async function onSatComplete(sat: number) {
  try {
    const updated = await setSat(id, Math.round(sat));
    setLamp(updated);
    updateState(id);
  } finally {
  }
}
```

**Important :** `Math.round()` sur les valeurs pour éviter d'envoyer des floats à l'API.

#### 2.2.4 Conversion HSV → RGB → Hex pour prévisualisation

```typescript
function hsvToRgb(h: number, s: number, v: number) {
  let r = 0, g = 0, b = 0;
  let i;
  let f, p, q, t;

  // h: 0-360, s: 0-1, v: 0-1
  i = Math.floor(h / 60) % 6;
  f = h / 60 - i;
  p = v * (1 - s);
  q = v * (1 - f * s);
  t = v * (1 - (1 - f) * s);

  switch (i) {
    case 0: r = v; g = t; b = p; break;
    case 1: r = q; g = v; b = p; break;
    case 2: r = p; g = v; b = t; break;
    case 3: r = p; g = q; b = v; break;
    case 4: r = t; g = p; b = v; break;
    case 5: r = v; g = p; b = q; break;
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
}

function rgbToHex(r: number, g: number, b: number) {
  return (
    "#" +
    [r, g, b]
      .map((x) => {
        const hex = x.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      })
      .join("")
  );
}

// Calcul de la prévisualisation
const hueDeg = (localHue / 65535) * 360;  // Philips (0-65535) → degrés (0-360)
const satNorm = localSat / 255;           // 0-255 → 0-1
const briNorm = localBrightness / 255;    // 0-255 → 0-1
const { r, g, b } = hsvToRgb(hueDeg, satNorm, briNorm);
const previewColor = rgbToHex(r, g, b);
```

**Algorithme :**
1. Conversion Philips Hue (0-65535) → degrés (0-360)
2. Normalisation sat/bri (0-255 → 0-1)
3. HSV → RGB via formule standard
4. RGB → Hex pour affichage

#### 2.2.5 Composants Slider

```typescript
<Slider
  minimumValue={0}
  maximumValue={255}
  value={localBrightness}
  onValueChange={(v) => setLocalBrightness(Math.round(v))}
  onSlidingComplete={(v) => onBrightnessComplete(Math.round(v))}
  minimumTrackTintColor="#007AFF"
  thumbTintColor="#007AFF"
/>
```

**Propriétés clés :**
- `value` : Valeur affichée (état local)
- `onValueChange` : Appelé en continu pendant le drag → mise à jour locale
- `onSlidingComplete` : Appelé une fois à la fin → appel API
- `Math.round()` : Garantit des entiers

### 2.3 Écran liste index.tsx

```typescript
export default function Index() {
  const [lamps, setLamps] = useState<Lamp[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleScan() {
    setLoading(true);
    try {
      const found = await scanNearby();
      setLamps(found);
    } finally {
      setLoading(false);
    }
  }

  async function handleConnect(id: string) {
    try {
      await connectToLamp(id);
      const updated = await scanNearby();
      setLamps(updated);
      router.push(`/lamp/${id}`);
    } catch (e) {
      console.warn(e);
    }
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>
        TheForbiddenLamp
      </Text>

      <Pressable
        onPress={handleScan}
        disabled={loading}
        style={{
          padding: 12,
          backgroundColor: loading ? "#ccc" : "#007AFF",
          borderRadius: 8,
          marginBottom: 16
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>
          {loading ? "Scanning..." : "Scan Nearby"}
        </Text>
      </Pressable>

      {lamps.map((lamp) => (
        <View
          key={lamp.id}
          style={{
            padding: 12,
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 8,
            marginBottom: 8
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "600" }}>
            {lamp.name}
          </Text>
          <Text style={{ fontSize: 12, color: "#666" }}>
            {lamp.connected ? "Connected" : "Not connected"}
          </Text>
          {!lamp.connected && (
            <Pressable
              onPress={() => handleConnect(lamp.id)}
              style={{
                marginTop: 8,
                padding: 8,
                backgroundColor: "#4CAF50",
                borderRadius: 6
              }}
            >
              <Text style={{ color: "#fff", textAlign: "center" }}>
                Connect
              </Text>
            </Pressable>
          )}
        </View>
      ))}
    </View>
  );
}
```

## 3. Configuration du projet

### 3.1 package.json

```json
{
  "name": "theforbiddenlamp",
  "main": "expo-router/entry",
  "version": "1.0.0",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web"
  },
  "dependencies": {
    "expo": "~52.0.0",
    "expo-router": "~4.0.0",
    "react": "18.3.1",
    "react-native": "0.76.5",
    "@react-native-community/slider": "latest"
  },
  "devDependencies": {
    "@types/react": "~18.3.12",
    "typescript": "^5.3.0"
  }
}
```

### 3.2 tsconfig.json

```json
{
  "compilerOptions": {
    "target": "esnext",
    "lib": ["esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-native"
  },
  "include": ["**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
```

### 3.3 app.json

```json
{
  "expo": {
    "name": "TheForbiddenLamp",
    "slug": "theforbiddenlamp",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "myapp",
    "userInterfaceStyle": "automatic",
    "newArchEnabled": true,
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "package": "com.theforbiddenlamp.app"
    },
    "plugins": [
      "expo-router"
    ]
  }
}
```

## 4. API Philips Hue - Référence

### 4.1 Endpoints utilisés

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `http://{ip}/description.xml` | Détection du bridge |
| POST | `http://{bridge}/api` | Authentification |
| GET | `http://{bridge}/api/{username}/lights` | Liste des lampes |
| PUT | `http://{bridge}/api/{username}/lights/{id}/state` | Mise à jour état |

### 4.2 Exemples de requêtes/réponses

#### Authentification

**Requête :**
```http
POST http://192.168.0.100/api
Content-Type: application/json

{
  "devicetype": "my_hue_app#mobile"
}
```

**Réponse (succès) :**
```json
[
  {
    "success": {
      "username": "1028d66426293e821ecfd9ef1a0731df"
    }
  }
]
```

**Réponse (bouton non appuyé) :**
```json
[
  {
    "error": {
      "type": 101,
      "address": "",
      "description": "link button not pressed"
    }
  }
]
```

#### Liste des lampes

**Requête :**
```http
GET http://192.168.0.100/api/1028d66426293e821ecfd9ef1a0731df/lights
```

**Réponse :**
```json
{
  "1": {
    "state": {
      "on": false,
      "bri": 100,
      "hue": 10000,
      "sat": 254,
      "effect": "none",
      "xy": [0.4693, 0.4752],
      "ct": 367,
      "alert": "select",
      "colormode": "hs",
      "mode": "homeautomation",
      "reachable": true
    },
    "name": "Hue Essential lamp 1",
    "type": "Extended color light",
    "modelid": "LCA016",
    ...
  },
  "2": { ... }
}
```

#### Mise à jour d'état

**Requête :**
```http
PUT http://192.168.0.100/api/{username}/lights/1/state
Content-Type: application/json

{
  "on": true,
  "bri": 200,
  "hue": 25000,
  "sat": 150
}
```

**Réponse :**
```json
[
  {"success": {"/lights/1/state/on": true}},
  {"success": {"/lights/1/state/bri": 200}},
  {"success": {"/lights/1/state/hue": 25000}},
  {"success": {"/lights/1/state/sat": 150}}
]
```

## 5. Schémas techniques

### 5.1 Diagramme de flux : Connexion et contrôle

```
┌─────────┐
│  START  │
└────┬────┘
     │
     ▼
┌──────────────────┐
│  Launch App      │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  Scan Network    │──→ findBridge()
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  Bridge Found?   │
└────┬─────────────┘
     │ Yes
     ▼
┌──────────────────┐
│  Get Username    │──→ getUsername()
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  Fetch Lamps     │──→ scanNearby()
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  Display List    │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  User Selects    │
│  Lamp            │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  Control Screen  │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  User Adjusts    │
│  Slider          │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  Update State    │──→ updateState()
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│  Lamp Changes    │
└────┬─────────────┘
     │
     ▼
┌─────────┐
│   END   │
└─────────┘
```

### 5.2 Architecture en couches - Diagramme

```
┌───────────────────────────────────────────────────────┐
│                  USER INTERFACE                       │
│  ┌─────────────┐         ┌──────────────────────┐     │
│  │  List View  │◄────────┤  Control View        │     │
│  │  (index)    │         │  (lamp/[id])         │     │
│  └──────┬──────┘         └──────────┬───────────┘     │
│         │                           │                 │
└─────────┼───────────────────────────┼─────────────────┘
          │                           │
          │    ┌──────────────────────┘
          │    │
┌─────────▼────▼────────────────────────────────────────┐
│              BUSINESS LOGIC                           │
│  ┌─────────────────────────────────────────────────┐  │
│  │         lampService.ts                          │  │
│  │  - scanNearby()                                 │  │
│  │  - connectToLamp()                              │  │
│  │  - getLamp()                                    │  │
│  │  - setOn(), setBrightness(), setHue(), setSat() │  │
│  │  - updateState()                                │  │
│  └────────────────┬────────────────────────────────┘  │
└───────────────────┼───────────────────────────────────┘
                    │
┌───────────────────▼────────────────────────────────────┐
│              DATA LAYER                                │
│  ┌─────────────────┐    ┌──────────────────────────┐   │
│  │  Philips Hue    │    │  initial_lamps.json      │   │
│  │  REST API       │    │  (Mock Data)             │   │
│  └─────────────────┘    └──────────────────────────┘   │
└────────────────────────────────────────────────────────┘
```

## 6. Dépendances et versions

### 6.1 Dépendances principales

```
expo: ~52.0.0
expo-router: ~4.0.0
react: 18.3.1
react-native: 0.76.5
@react-native-community/slider: ^4.5.3
typescript: ^5.3.0
```

### 6.2 Installation

```bash
# Clone du projet
git clone git@github.com:LaBrique/TheForbiddenLamp.git
cd TheForbiddenLamp

# Installation des dépendances
npm install

# Lancement en développement
npm start

# Lancement sur Android
npm run android

# Lancement sur iOS
npm run ios
```

## 7. Bonnes pratiques implémentées

### 7.1 TypeScript strict
- Typage fort de toutes les fonctions
- Interfaces complètes (Lamp type)
- Pas de `any` sauf nécessaire

### 7.2 Gestion d'état
- État local pour UI réactive
- Séparation état/logique métier
- Cleanup des useEffect

### 7.3 Gestion d'erreurs
- Try-catch sur toutes les opérations réseau
- Fallback sur données mock
- Messages de log explicites

### 7.4 Performance
- Debouncing via onSlidingComplete
- État local pour éviter les re-renders
- Parallélisation du scan réseau

### 7.5 Architecture
- Séparation services/composants
- Module unique pour logique API
- Composants fonctionnels React
