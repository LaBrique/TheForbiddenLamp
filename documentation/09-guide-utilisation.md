# Guide d'Utilisation - TheForbiddenLamp

## 📱 Bienvenue dans TheForbiddenLamp !

Votre application mobile pour contrôler facilement vos lampes Philips Hue.

---

## 📋 Table des matières

1. [Introduction](#1-introduction)
2. [Installation](#2-installation)
3. [Premier démarrage](#3-premier-démarrage)
4. [Utilisation quotidienne](#4-utilisation-quotidienne)
5. [Fonctionnalités avancées](#5-fonctionnalités-avancées)
6. [Résolution de problèmes](#6-résolution-de-problèmes)
7. [Conseils et astuces](#7-conseils-et-astuces)
8. [FAQ](#8-faq)

---

## 1. Introduction

### 1.1 Qu'est-ce que TheForbiddenLamp ?

TheForbiddenLamp est une application mobile simple et intuitive qui vous permet de contrôler vos lampes connectées Philips Hue directement depuis votre smartphone.

**Fonctionnalités principales :**
- 🔍 Découverte automatique de vos lampes
- 💡 Allumer/éteindre vos lampes
- 🌈 Changer les couleurs
- 🔆 Ajuster la luminosité
- 🎨 Prévisualiser les couleurs en temps réel

### 1.2 De quoi avez-vous besoin ?

**Matériel requis :**
- ✅ Un smartphone (iOS 13+ ou Android 5.0+)
- ✅ Un bridge Philips Hue configuré
- ✅ Au moins une lampe Philips Hue
- ✅ Une connexion Wi-Fi

**Important :** Votre smartphone et votre bridge Philips Hue doivent être connectés au même réseau Wi-Fi.

### 1.3 Avantages de TheForbiddenLamp

✅ **Simple** : Interface épurée et intuitive  
✅ **Rapide** : Contrôle immédiat de vos lampes  
✅ **Privé** : Aucune donnée n'est collectée  
✅ **Local** : Fonctionne sans connexion Internet  
✅ **Gratuit** : 100% gratuit et sans publicité

---

## 2. Installation

### 2.1 Téléchargement

**Sur iOS :**
1. Ouvrez l'App Store
2. Recherchez "TheForbiddenLamp"
3. Appuyez sur "Télécharger"
4. Attendez la fin de l'installation

**Sur Android :**
1. Ouvrez le Google Play Store
2. Recherchez "TheForbiddenLamp"
3. Appuyez sur "Installer"
4. Attendez la fin de l'installation

### 2.2 Permissions

L'application demandera les permissions suivantes :

**Accès réseau local (requis)**
- Nécessaire pour découvrir et communiquer avec le bridge Philips Hue
- Appuyez sur "Autoriser"

**Aucune autre permission n'est demandée.**

### 2.3 Vérification de l'installation

1. Localisez l'icône TheForbiddenLamp sur votre écran d'accueil
2. Appuyez pour lancer l'application
3. Si l'application s'ouvre, l'installation est réussie ✅

---

## 3. Premier démarrage

### 3.1 Configuration initiale

#### Étape 1 : Lancer l'application

Appuyez sur l'icône TheForbiddenLamp.

Vous verrez l'écran d'accueil :
```
┌─────────────────────────────────┐
│ TheForbiddenLamp                │
│                                 │
│ ┌─────────────────────────────┐│
│ │     Scan Nearby             ││
│ └─────────────────────────────┘│
│                                 │
└─────────────────────────────────┘
```

#### Étape 2 : Scanner le réseau

1. **Appuyez sur le bouton "Scan Nearby"**
2. L'application va chercher votre bridge Philips Hue
3. Cela prend environ 3-5 secondes

💡 **Astuce :** Assurez-vous que votre bridge est bien allumé et connecté à votre réseau Wi-Fi.

#### Étape 3 : Authentification (premier usage uniquement)

Si c'est la première fois que vous utilisez l'application, vous devrez effectuer une authentification :

1. **Un message apparaîtra vous demandant d'appuyer sur le bouton de votre bridge**

2. **Allez jusqu'à votre bridge Philips Hue**
   - C'est le boîtier rond avec un bouton au centre

3. **Appuyez sur le bouton central du bridge**
   - Vous avez 30 secondes pour le faire

4. **Revenez à l'application**
   - L'authentification se fait automatiquement

✅ **C'est fait !** Cette étape ne sera plus nécessaire à l'avenir.

#### Étape 4 : Vos lampes apparaissent

Après l'authentification, vous verrez la liste de vos lampes :

```
┌─────────────────────────────────┐
│ TheForbiddenLamp                │
│                                 │
│ ┌─────────────────────────────┐│
│ │ Salon - Lampe 1             ││
│ │ Not connected               ││
│ │ ┌───────────────────────┐   ││
│ │ │      Connect          │   ││
│ │ └───────────────────────┘   ││
│ └─────────────────────────────┘│
│                                 │
│ ┌─────────────────────────────┐│
│ │ Chambre - Lampe 2           ││
│ │ Not connected               ││
│ │ ┌───────────────────────┐   ││
│ │ │      Connect          │   ││
│ │ └───────────────────────┘   ││
│ └─────────────────────────────┘│
└─────────────────────────────────┘
```

🎉 **Félicitations !** Vous êtes prêt à contrôler vos lampes.

---

## 4. Utilisation quotidienne

### 4.1 Contrôler une lampe

#### Étape 1 : Se connecter à une lampe

1. Depuis la liste, **appuyez sur "Connect"** pour la lampe souhaitée
2. L'écran de contrôle s'ouvre automatiquement

#### Étape 2 : Écran de contrôle

```
┌─────────────────────────────────┐
│ ← Salon - Lampe 1               │
│                                 │
│ Power              [●ON ]       │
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
│ ┌─────────────────────────────┐│
│ │         #3AC84E             ││
│ │     [Couleur verte]         ││
│ └─────────────────────────────┘│
│                                 │
│ ┌─────────────────────────────┐│
│ │       Disconnect            ││
│ └─────────────────────────────┘│
└─────────────────────────────────┘
```

### 4.2 Allumer/Éteindre une lampe

**Pour allumer :**
1. Appuyez sur le switch "Power"
2. Il passe à "ON"
3. La lampe s'allume en ~1 seconde

**Pour éteindre :**
1. Appuyez à nouveau sur le switch
2. Il passe à "OFF"
3. La lampe s'éteint en ~1 seconde

💡 **Astuce :** Le changement dans l'interface est immédiat, la lampe physique suit juste après.

### 4.3 Régler la luminosité

**Comment faire :**
1. Placez votre doigt sur le slider "Brightness"
2. Déplacez-le vers la gauche (plus sombre) ou la droite (plus lumineux)
3. Relâchez quand vous avez atteint la luminosité souhaitée
4. La lampe s'ajuste automatiquement

**Valeurs :**
- **0** = Luminosité minimale (presque éteint)
- **128** = Luminosité moyenne
- **255** = Luminosité maximale

💡 **Astuce :** Vous voyez la valeur changer en temps réel pendant que vous bougez le slider.

### 4.4 Changer la couleur

#### Régler la saturation

La saturation détermine la "pureté" de la couleur.

**Comment faire :**
1. Déplacez le slider "Saturation"
2. Observez la prévisualisation changer en temps réel

**Effet :**
- **0** = Blanc pur (pas de couleur)
- **128** = Couleur moyennement saturée
- **255** = Couleur très vive et saturée

#### Régler la teinte (Hue)

La teinte détermine la couleur elle-même.

**Comment faire :**
1. Déplacez le slider "Hue"
2. Parcourez toutes les couleurs de l'arc-en-ciel

**Effet :**
- **0** = Rouge
- **10000** = Orange
- **20000** = Jaune
- **30000** = Vert
- **40000** = Cyan
- **50000** = Bleu
- **60000** = Magenta
- **65535** = Rouge (retour au début)

💡 **Astuce :** La prévisualisation vous montre exactement la couleur qui sera appliquée !

### 4.5 Utiliser la prévisualisation

La zone "Color Preview" vous montre :
- **La couleur exacte** que votre lampe affichera
- **Le code hex** de la couleur (ex: #3AC84E)

**Utilisation :**
1. Ajustez les sliders de luminosité, saturation et teinte
2. Observez la prévisualisation changer en temps réel
3. Quand la couleur vous plaît, relâchez
4. La lampe adopte cette couleur

💡 **Astuce :** C'est parfait pour trouver LA couleur exacte que vous voulez avant de l'appliquer.

### 4.6 Se déconnecter d'une lampe

**Quand vous avez terminé :**
1. Appuyez sur le bouton "Disconnect" en bas
2. Vous revenez à la liste des lampes
3. La lampe est de nouveau disponible pour connexion

**Ou simplement :**
- Appuyez sur la flèche ← en haut à gauche

---

## 5. Fonctionnalités avancées

### 5.1 Contrôler plusieurs lampes

**Pour contrôler plusieurs lampes successivement :**

1. Connectez-vous à la lampe 1
2. Ajustez ses paramètres
3. Déconnectez-vous (bouton Disconnect)
4. Connectez-vous à la lampe 2
5. Ajustez ses paramètres
6. Et ainsi de suite...

### 5.2 Créer des ambiances

**Exemples d'ambiances prédéfinies :**

#### 🌅 Lever de soleil (Orange doux)
- Brightness: 100
- Saturation: 180
- Hue: 8000

#### 🌊 Océan (Bleu cyan)
- Brightness: 150
- Saturation: 200
- Hue: 40000

#### 🌳 Nature (Vert forêt)
- Brightness: 120
- Saturation: 220
- Hue: 30000

#### 🔥 Feu de cheminée (Rouge-orange)
- Brightness: 180
- Saturation: 255
- Hue: 5000

#### 🌙 Clair de lune (Bleu pâle)
- Brightness: 80
- Saturation: 100
- Hue: 45000

#### 💜 Détente (Violet doux)
- Brightness: 100
- Saturation: 150
- Hue: 50000

💡 **Astuce :** Notez vos combinaisons préférées pour les retrouver facilement !

### 5.3 Lumière blanche

**Pour obtenir une lumière blanche pure :**

1. Réglez la **Saturation à 0**
2. Ajustez la **Brightness** selon vos préférences
3. Le Hue n'a plus d'effet

**Variations de blanc :**
- Brightness: 255, Saturation: 0 → Blanc éclatant
- Brightness: 150, Saturation: 0 → Blanc neutre
- Brightness: 50, Saturation: 0 → Blanc tamisé

### 5.4 Actualiser la liste des lampes

**Si vous avez ajouté/retiré des lampes :**

1. Retournez à l'écran de liste (bouton ←)
2. Appuyez sur "Scan Nearby"
3. La liste se met à jour avec les nouvelles lampes

💡 **Quand actualiser ?**
- Après avoir ajouté une nouvelle lampe à votre bridge
- Si une lampe n'apparaît pas dans la liste
- En cas de problème de connexion

---

## 6. Résolution de problèmes

### 6.1 Le bridge n'est pas trouvé

**Symptôme :** Le scan ne trouve aucune lampe.

**Solutions :**

✅ **Vérifiez la connexion du bridge**
- Assurez-vous que le bridge est allumé (LED bleue)
- Vérifiez qu'il est bien branché au routeur (câble Ethernet)

✅ **Vérifiez votre connexion Wi-Fi**
- Ouvrez les paramètres de votre smartphone
- Vérifiez que vous êtes bien connecté au Wi-Fi
- Assurez-vous que c'est le même réseau que le bridge

✅ **Redémarrez le bridge**
1. Débranchez le bridge de l'alimentation
2. Attendez 10 secondes
3. Rebranchez-le
4. Attendez que la LED devienne bleue
5. Réessayez le scan dans l'application

✅ **Redémarrez votre smartphone**
- Parfois, un simple redémarrage résout le problème

### 6.2 L'authentification échoue

**Symptôme :** Message "link button not pressed"

**Solution :**

1. Relancez le scan (bouton "Scan Nearby")
2. **Dès que le message apparaît**, allez appuyer sur le bouton du bridge
3. Vous avez 30 secondes, ne tardez pas !
4. Appuyez fermement sur le bouton central du bridge
5. Revenez à l'application

💡 **Astuce :** Préparez-vous à appuyer sur le bouton AVANT de lancer le scan.

### 6.3 Une lampe ne répond pas

**Symptôme :** La commande est envoyée mais la lampe ne change pas.

**Solutions :**

✅ **Vérifiez l'alimentation de la lampe**
- Assurez-vous que la lampe est bien alimentée électriquement
- Vérifiez que l'interrupteur mural est en position ON

✅ **Vérifiez la connexion de la lampe au bridge**
- Ouvrez l'application officielle Philips Hue
- Vérifiez que la lampe apparaît comme "Joignable"

✅ **Rapprochez la lampe du bridge**
- Si la lampe est trop loin, le signal peut ne pas passer
- Distance maximale recommandée : 10-15 mètres

✅ **Redémarrez la lampe**
1. Éteignez l'interrupteur mural
2. Attendez 10 secondes
3. Rallumez
4. Attendez 30 secondes
5. Réessayez dans l'application

### 6.4 L'application est lente

**Symptôme :** L'application met du temps à répondre.

**Solutions :**

✅ **Vérifiez votre connexion Wi-Fi**
- Signal Wi-Fi faible = réponses lentes
- Rapprochez-vous du routeur

✅ **Redémarrez l'application**
1. Fermez complètement l'application
2. Relancez-la

✅ **Redémarrez votre smartphone**
- Libère la mémoire et améliore les performances

✅ **Vérifiez les autres appareils sur le réseau**
- Un réseau surchargé peut ralentir la communication

### 6.5 Les couleurs ne correspondent pas

**Symptôme :** La couleur affichée dans l'aperçu ne correspond pas à la lampe.

**Explication :**
Ceci est normal et dépend du modèle de lampe. Toutes les lampes Philips Hue n'ont pas le même gamut de couleurs.

**Solutions :**

✅ **Utilisez la prévisualisation comme guide**
- La prévisualisation vous donne une idée
- La couleur réelle dépend de votre modèle de lampe

✅ **Consultez les spécifications de votre lampe**
- Certaines lampes ne peuvent afficher que des blancs
- D'autres ont un gamut de couleurs limité

💡 **Note :** Les lampes "Hue White" ne peuvent afficher que du blanc, les lampes "Hue Color" affichent toutes les couleurs.

### 6.6 L'application crash

**Symptôme :** L'application se ferme inopinément.

**Solutions :**

✅ **Redémarrez l'application**
- Fermez et relancez

✅ **Mettez à jour l'application**
- Vérifiez sur l'App Store / Play Store
- Installez la dernière version

✅ **Redémarrez votre smartphone**
- Résout la plupart des problèmes

✅ **Réinstallez l'application**
1. Désinstallez l'application
2. Téléchargez-la à nouveau
3. Réinstallez

---

## 7. Conseils et astuces

### 7.1 Optimiser l'expérience

💡 **Conseil 1 : Gardez votre smartphone et bridge proches**
- Meilleure qualité de signal
- Réponses plus rapides

💡 **Conseil 2 : Nommez vos lampes clairement**
- Utilisez l'application Philips Hue pour renommer vos lampes
- Ex: "Salon - Gauche", "Chambre - Plafond"
- Plus facile à identifier dans TheForbiddenLamp

💡 **Conseil 3 : Utilisez la prévisualisation**
- Parfait pour trouver la couleur exacte
- Évite les essais/erreurs

💡 **Conseil 4 : Créez votre palette de couleurs**
- Notez vos combinaisons préférées
- Brightness / Saturation / Hue
- Recréez-les facilement

### 7.2 Économiser la batterie

💡 **Astuce 1 : Fermez l'app quand vous ne l'utilisez pas**
- L'app ne consomme pas en arrière-plan
- Mais fermez-la pour économiser

💡 **Astuce 2 : Évitez les changements rapides répétés**
- Chaque changement consomme de la batterie
- Trouvez votre réglage puis validez

### 7.3 Astuces de couleur

💡 **Pour un blanc chaud (type incandescence) :**
- Brightness: 200
- Saturation: 40
- Hue: 8000

💡 **Pour un blanc froid (type bureau) :**
- Brightness: 255
- Saturation: 0
- (Hue n'a pas d'importance)

💡 **Pour simuler un coucher de soleil :**
- Commencez avec Hue: 8000 (orange)
- Diminuez progressivement Brightness de 200 à 50
- Augmentez légèrement Saturation

### 7.4 Utilisation quotidienne

💡 **Le matin :**
- Lumière blanche froide pour se réveiller
- Brightness: 255, Saturation: 0

💡 **Le soir :**
- Lumière chaude et tamisée pour se détendre
- Brightness: 80, Saturation: 100, Hue: 8000

💡 **Pour lire :**
- Lumière blanche neutre
- Brightness: 200, Saturation: 0

💡 **Pour regarder un film :**
- Lumière bleue tamisée
- Brightness: 50, Saturation: 150, Hue: 45000

---

## 8. FAQ

### Q1 : L'application est-elle gratuite ?
**R :** Oui, TheForbiddenLamp est 100% gratuite et sans publicité.

### Q2 : Mes données sont-elles collectées ?
**R :** Non. Aucune donnée personnelle n'est collectée. Tout fonctionne en local sur votre réseau.

### Q3 : Puis-je contrôler mes lampes à distance ?
**R :** Non, vous devez être connecté au même réseau Wi-Fi que votre bridge.

### Q4 : L'application fonctionne-t-elle sans Internet ?
**R :** Oui ! Seule une connexion Wi-Fi au même réseau que le bridge est nécessaire.

### Q5 : Combien de lampes puis-je contrôler ?
**R :** Vous pouvez contrôler toutes vos lampes Philips Hue, une à la fois.

### Q6 : Puis-je contrôler plusieurs lampes simultanément ?
**R :** Non, dans la version actuelle, vous contrôlez les lampes individuellement.

### Q7 : L'application fonctionne-t-elle avec d'autres marques de lampes ?
**R :** Non, uniquement avec les lampes Philips Hue.

### Q8 : Dois-je laisser l'application ouverte ?
**R :** Non, vous pouvez la fermer. Les réglages sont sauvegardés sur le bridge.

### Q9 : Puis-je utiliser l'application et l'app officielle en même temps ?
**R :** Oui, les deux fonctionnent indépendamment.

### Q10 : Comment désinstaller l'application ?
**R :**
- **iOS :** Appui long sur l'icône → "Supprimer l'app"
- **Android :** Paramètres → Applications → TheForbiddenLamp → Désinstaller

---

## 📞 Support

### Besoin d'aide ?

**Pour des questions ou problèmes :**
- Consultez d'abord cette documentation
- Vérifiez la section "Résolution de problèmes"
- Consultez la FAQ

**Projet pédagogique :**
Cette application a été réalisée dans le cadre d'un projet étudiant (Mastère 2 Développement Mobile & IoT - Ynov).

---

## 🎉 Profitez de vos lampes !

Vous êtes maintenant prêt à profiter pleinement de TheForbiddenLamp et de vos lampes Philips Hue.

**Bon éclairage ! 💡🌈**

---

*Guide d'utilisation - TheForbiddenLamp v1.0 - Janvier 2026*
