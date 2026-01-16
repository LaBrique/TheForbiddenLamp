# Politique de Confidentialité - TheForbiddenLamp

**Date d'entrée en vigueur :** Janvier 2026  
**Dernière mise à jour :** Janvier 2026

---

## Préambule

La présente Politique de Confidentialité décrit la manière dont l'application mobile **TheForbiddenLamp** traite les données et respecte votre vie privée.

**TheForbiddenLamp** est une application de contrôle des lampes connectées Philips Hue, développée dans le cadre d'un projet pédagogique par un étudiant en Mastère 2 Développement Mobile & IoT à Ynov.

Cette politique s'applique à toutes les versions de l'application disponibles sur iOS (App Store) et Android (Google Play Store).

---

## 1. Engagement de confidentialité

### 1.1 Principe de minimisation

**L'application TheForbiddenLamp respecte le principe de minimisation des données.**

Conformément au Règlement Général sur la Protection des Données (RGPD), nous nous engageons à ne collecter que les données **strictement nécessaires** au fonctionnement de l'application.

### 1.2 Transparence

Nous croyons en la transparence totale concernant le traitement des données.

Cette politique détaille de manière exhaustive :
- Quelles données sont collectées (si applicable)
- Comment elles sont utilisées
- Où elles sont stockées
- Comment elles sont sécurisées
- Quels sont vos droits

### 1.3 Respect de la vie privée

**Votre vie privée est notre priorité absolue.**

L'application a été conçue dès le départ avec une approche "Privacy by Design", c'est-à-dire que la protection de vos données est intégrée dans l'architecture même de l'application.

---

## 2. Collecte des données

### 2.1 Données personnelles

**IMPORTANT : L'application TheForbiddenLamp ne collecte AUCUNE donnée personnelle.**

L'application ne vous demande pas et ne collecte pas :
- ❌ Nom, prénom
- ❌ Adresse email
- ❌ Numéro de téléphone
- ❌ Adresse postale
- ❌ Date de naissance
- ❌ Informations de localisation GPS
- ❌ Photos ou médias
- ❌ Contacts
- ❌ Informations de paiement
- ❌ Identifiants publicitaires

**Aucun compte utilisateur n'est requis pour utiliser l'application.**

### 2.2 Données techniques

L'application traite temporairement certaines données techniques nécessaires à son fonctionnement :

#### 2.2.1 Informations réseau

**Adresse IP locale du Bridge Philips Hue**
- **Nature :** Adresse IP sur votre réseau local privé (ex: 192.168.1.50)
- **Finalité :** Permettre à l'application de communiquer avec votre Bridge Philips Hue
- **Stockage :** Mémoire vive de l'application uniquement, effacée à la fermeture
- **Transmission :** Aucune. L'adresse reste dans votre réseau local
- **Durée de conservation :** Le temps de la session d'utilisation

**Scan du réseau local**
- **Nature :** Scan des appareils sur votre réseau Wi-Fi local
- **Finalité :** Détecter automatiquement votre Bridge Philips Hue
- **Méthode :** Envoi de requêtes HTTP vers des adresses IP locales typiques (192.168.x.x)
- **Stockage :** Aucun. Traitement en temps réel uniquement
- **Transmission :** Aucune. Tout reste en local

#### 2.2.2 Token d'authentification Philips Hue

**Username/Token API**
- **Nature :** Chaîne de caractères générée par le Bridge Philips Hue lors de l'appairage
- **Finalité :** Authentifier les requêtes de l'application auprès de votre Bridge
- **Format :** Exemple: "aB3cDe4FgH5iJkL6mNoPqRsTuVwXyZ1234567890"
- **Stockage :** Mémoire vive de l'application, effacé à la fermeture
- **Génération :** Par votre Bridge Philips Hue, pas par notre application
- **Transmission :** Aucune transmission vers l'extérieur
- **Note :** Ce token ne permet PAS d'identifier l'utilisateur personnellement

#### 2.2.3 État des lampes

**Informations sur vos lampes Philips Hue**
- **Nature :** Nom des lampes, état (allumé/éteint), luminosité, saturation, teinte
- **Finalité :** Afficher l'état actuel et permettre le contrôle
- **Provenance :** Récupéré directement depuis votre Bridge Philips Hue
- **Stockage :** Mémoire vive uniquement, pas de sauvegarde persistante
- **Transmission :** Communication directe entre votre smartphone et votre Bridge, aucune transmission externe

### 2.3 Absence d'Analytics

**Aucune donnée analytique n'est collectée.**

L'application n'utilise aucun service d'analytics tel que :
- ❌ Google Analytics
- ❌ Firebase Analytics
- ❌ Mixpanel
- ❌ Amplitude
- ❌ Autres services de statistiques

Nous ne savons pas :
- Combien de fois vous ouvrez l'application
- Quelles fonctionnalités vous utilisez
- Combien de temps vous l'utilisez
- Quelles erreurs vous rencontrez

### 2.4 Absence de publicité

**Aucun tracking publicitaire.**

L'application ne contient aucune publicité et n'utilise aucun tracker publicitaire.

Aucun identifiant publicitaire (IDFA sur iOS, AAID sur Android) n'est collecté ou traité.

---

## 3. Utilisation des données

### 3.1 Finalité

Les données techniques mentionnées ci-dessus sont utilisées **exclusivement** pour :

✅ Détecter automatiquement votre Bridge Philips Hue sur le réseau  
✅ S'authentifier auprès de votre Bridge  
✅ Récupérer la liste de vos lampes  
✅ Afficher l'état actuel de vos lampes  
✅ Envoyer des commandes de contrôle (allumer/éteindre, régler luminosité, etc.)  

**Aucune autre utilisation n'est effectuée.**

### 3.2 Base légale (RGPD)

Le traitement des données techniques repose sur la base légale de l'**exécution du contrat** (Art. 6.1.b du RGPD).

Sans ces données techniques, l'application ne peut pas fonctionner et fournir le service attendu (contrôle des lampes Philips Hue).

### 3.3 Pas de profilage

**Aucun profilage utilisateur n'est effectué.**

L'application ne crée pas de profil utilisateur et n'analyse pas vos habitudes ou comportements.

### 3.4 Pas de décision automatisée

L'application ne prend aucune décision automatisée ayant des effets juridiques ou significatifs sur vous.

---

## 4. Stockage et conservation des données

### 4.1 Stockage local uniquement

**Toutes les données techniques sont stockées en mémoire vive (RAM) de votre smartphone.**

Aucune donnée n'est écrite sur le stockage persistant de votre appareil (ni disque, ni base de données).

### 4.2 Durée de conservation

**Les données sont conservées uniquement pendant l'utilisation de l'application.**

Dès que vous fermez l'application :
- ✅ L'adresse IP du Bridge est effacée
- ✅ Le token d'authentification est effacé
- ✅ Les informations sur les lampes sont effacées

À chaque nouvelle ouverture de l'application, le processus recommence (scan du réseau, authentification).

### 4.3 Pas de cache persistant

L'application n'utilise aucun mécanisme de cache persistant.

Aucun fichier contenant des données utilisateur n'est créé sur votre smartphone.

### 4.4 Désinstallation

En désinstallant l'application, vous supprimez automatiquement tout ce qui pourrait subsister (bien qu'il n'y ait rien de persistant).

**Note importante :** Le token d'authentification créé dans votre Bridge Philips Hue reste présent. Pour le supprimer, utilisez l'application officielle Philips Hue ou l'interface web du Bridge.

---

## 5. Partage et transmission des données

### 5.1 Aucune transmission externe

**Les données techniques ne quittent JAMAIS votre réseau local.**

L'architecture de l'application garantit que :
- ✅ Toute communication se fait entre votre smartphone et votre Bridge Philips Hue
- ✅ Aucune donnée n'est envoyée vers un serveur externe
- ✅ Aucune donnée n'est transmise au développeur de l'application
- ✅ Aucune donnée n'est partagée avec des tiers

### 5.2 Absence de serveur backend

L'application **ne dispose d'aucun serveur backend**.

Il n'existe aucun serveur central vers lequel des données seraient transmises.

### 5.3 Communication directe

Le schéma de communication est le suivant :

```
[Votre Smartphone] ←→ [Votre réseau Wi-Fi local] ←→ [Votre Bridge Philips Hue] ←→ [Vos Lampes Philips Hue]
```

**Aucun intermédiaire externe.**

### 5.4 API Philips Hue

L'application utilise l'**API locale** du Bridge Philips Hue.

**Important :**
- L'API est accessible uniquement sur votre réseau local
- Aucune requête n'est envoyée vers les serveurs cloud de Philips
- Le fonctionnement est 100% offline (après installation)

Si vous utilisez l'application officielle Philips Hue, consultez la politique de confidentialité de Philips/Signify pour connaître leurs pratiques de collecte de données.

### 5.5 Pas de partenaires commerciaux

L'application ne partage aucune donnée avec des partenaires commerciaux, car :
- Il n'y a pas de partenaires commerciaux
- Il s'agit d'un projet pédagogique sans visée commerciale
- Aucun tiers n'est impliqué dans le fonctionnement de l'application

---

## 6. Sécurité des données

### 6.1 Mesures de sécurité techniques

Bien que l'application ne stocke pas de données sensibles de manière persistante, plusieurs mesures de sécurité sont en place :

**Communication sécurisée**
- Protocole HTTPS pour les communications avec le Bridge (si supporté)
- Validation des certificats SSL
- Protection contre les attaques man-in-the-middle

**Gestion du token**
- Token stocké uniquement en mémoire vive
- Jamais enregistré en clair sur le disque
- Effacement automatique à la fermeture de l'application

**Validation des entrées**
- Validation de toutes les entrées utilisateur
- Protection contre les injections
- Vérification des formats de données

### 6.2 Bonnes pratiques

**Recommandations pour les utilisateurs :**

✅ Utilisez un réseau Wi-Fi sécurisé (WPA2/WPA3)  
✅ Utilisez un mot de passe fort pour votre réseau Wi-Fi  
✅ Maintenez votre Bridge Philips Hue à jour  
✅ Ne partagez pas votre token d'authentification  
✅ Utilisez l'application uniquement sur votre réseau domestique  

### 6.3 Limites de sécurité

**Limitations connues :**

⚠️ La sécurité dépend en grande partie de la sécurité de votre réseau Wi-Fi domestique  
⚠️ Si quelqu'un accède à votre réseau local, il peut potentiellement interagir avec votre Bridge  
⚠️ L'application est un projet pédagogique et n'a pas fait l'objet d'un audit de sécurité professionnel  

### 6.4 Signalement de vulnérabilités

Si vous découvrez une vulnérabilité de sécurité dans l'application, veuillez le signaler via les canaux académiques (Ynov).

---

## 7. Vos droits (RGPD)

### 7.1 Applicabilité du RGPD

Le Règlement Général sur la Protection des Données (RGPD) vous confère plusieurs droits concernant vos données personnelles.

**Dans le cas de TheForbiddenLamp :**

Étant donné que l'application **ne collecte aucune donnée personnelle**, la plupart des droits RGPD ne sont pas applicables en pratique.

Néanmoins, voici vos droits et leur applicabilité :

### 7.2 Droit d'accès (Art. 15 RGPD)

**Vous avez le droit d'accéder à vos données personnelles.**

**Pour TheForbiddenLamp :** Aucune donnée personnelle n'étant collectée ou stockée, il n'y a aucune donnée à laquelle accéder.

Les données techniques (adresse IP du Bridge, token) sont stockées uniquement en mémoire vive et ne sont pas récupérables.

### 7.3 Droit de rectification (Art. 16 RGPD)

**Vous avez le droit de corriger vos données personnelles inexactes.**

**Pour TheForbiddenLamp :** Non applicable, aucune donnée personnelle n'est stockée.

### 7.4 Droit à l'effacement / "Droit à l'oubli" (Art. 17 RGPD)

**Vous avez le droit de demander la suppression de vos données personnelles.**

**Pour TheForbiddenLamp :** Les données techniques sont automatiquement effacées à la fermeture de l'application. Aucune action n'est nécessaire de votre part.

Si vous souhaitez supprimer définitivement toute trace :
1. Fermez l'application (effacement automatique des données en mémoire)
2. Désinstallez l'application de votre smartphone
3. Supprimez le token d'authentification de votre Bridge Philips Hue (via l'app Philips officielle)

### 7.5 Droit à la limitation du traitement (Art. 18 RGPD)

**Vous avez le droit de limiter le traitement de vos données.**

**Pour TheForbiddenLamp :** Le seul moyen de limiter le traitement est de cesser d'utiliser l'application.

### 7.6 Droit à la portabilité (Art. 20 RGPD)

**Vous avez le droit de récupérer vos données dans un format structuré.**

**Pour TheForbiddenLamp :** Aucune donnée personnelle n'est collectée, donc rien à exporter.

Si vous souhaitez récupérer des informations sur vos lampes Philips Hue, utilisez l'interface API officielle du Bridge.

### 7.7 Droit d'opposition (Art. 21 RGPD)

**Vous avez le droit de vous opposer au traitement de vos données.**

**Pour TheForbiddenLamp :** Le traitement des données techniques est indispensable au fonctionnement. Si vous vous y opposez, n'utilisez pas l'application.

Aucun traitement à des fins de marketing, profilage ou publicité n'est effectué.

### 7.8 Droit de ne pas faire l'objet d'une décision automatisée (Art. 22 RGPD)

**Vous avez le droit de ne pas être soumis à une décision basée exclusivement sur un traitement automatisé.**

**Pour TheForbiddenLamp :** Aucune décision automatisée n'est prise. Vous contrôlez manuellement vos lampes.

### 7.9 Exercice de vos droits

Pour exercer vos droits, vous pouvez contacter le développeur via les canaux académiques d'Ynov.

**Délai de réponse :** Conformément au RGPD, réponse dans un délai d'un mois maximum.

**Gratuité :** L'exercice de vos droits est gratuit.

### 7.10 Droit de réclamation

Si vous estimez que vos droits ne sont pas respectés, vous avez le droit d'introduire une réclamation auprès de la **CNIL** (Commission Nationale de l'Informatique et des Libertés).

**CNIL**  
3 Place de Fontenoy  
TSA 80715  
75334 Paris Cedex 07  
Tél : 01 53 73 22 22  
Site web : https://www.cnil.fr

---

## 8. Cookies et traceurs

### 8.1 Absence de cookies

**L'application TheForbiddenLamp n'utilise aucun cookie.**

Les cookies sont des fichiers texte stockés sur votre appareil par un site web ou une application. Ils sont couramment utilisés pour :
- Mémoriser vos préférences
- Suivre votre activité
- Afficher de la publicité ciblée

**TheForbiddenLamp n'utilise AUCUN de ces mécanismes.**

### 8.2 Absence de traceurs

**Aucun traceur (tracker) n'est utilisé.**

L'application ne suit pas :
- ❌ Vos actions dans l'application
- ❌ Votre navigation
- ❌ Vos clics
- ❌ Le temps passé
- ❌ Les fonctionnalités utilisées

### 8.3 Outils tiers

**Aucun SDK tiers de tracking n'est intégré.**

L'application n'utilise pas :
- ❌ Facebook SDK
- ❌ Google Analytics
- ❌ Firebase Analytics
- ❌ Mixpanel
- ❌ Segment
- ❌ Autres outils d'analyse

---

## 9. Services tiers et intégrations

### 9.1 Bridge Philips Hue

**L'application communique avec votre Bridge Philips Hue.**

**Important :**
- Cette communication est directe (smartphone ↔ Bridge)
- Elle se fait sur votre réseau local privé
- Aucune donnée ne transite par les serveurs de Philips

**Données concernées :**
- Commandes de contrôle (allumer, éteindre, régler luminosité, etc.)
- Récupération de l'état des lampes

**Confidentialité :**
- Philips n'a pas accès à ces données via notre application
- Si vous utilisez l'application officielle Philips Hue, consultez leur politique de confidentialité

### 9.2 App Stores

**Distribution via App Store (iOS) et Google Play Store (Android).**

**Apple App Store :**
- Apple peut collecter des données sur les téléchargements et mises à jour
- Consultez la politique de confidentialité d'Apple pour plus d'informations
- Site : https://www.apple.com/legal/privacy/

**Google Play Store :**
- Google peut collecter des données sur les téléchargements et mises à jour
- Consultez la politique de confidentialité de Google pour plus d'informations
- Site : https://policies.google.com/privacy

**Note :** Ces collectes sont effectuées par Apple et Google, pas par l'application TheForbiddenLamp.

### 9.3 Pas d'autres services tiers

L'application n'intègre aucun autre service tiers :
- ❌ Pas de service cloud
- ❌ Pas de service de crash reporting
- ❌ Pas de service de notifications push
- ❌ Pas de réseaux sociaux
- ❌ Pas de systèmes de paiement

---

## 10. Données relatives aux mineurs

### 10.1 Âge minimum

L'application ne cible pas spécifiquement les mineurs.

**Recommandation :** L'utilisation de l'application par des mineurs de moins de 15 ans devrait se faire sous la supervision d'un adulte.

### 10.2 Protection des mineurs

Conformément au RGPD et à la législation française, aucune donnée personnelle de mineurs n'est collectée.

L'application ne collecte aucune donnée personnelle, quel que soit l'âge de l'utilisateur.

### 10.3 Responsabilité parentale

Les parents ou tuteurs légaux sont responsables de l'utilisation de l'application par les mineurs dont ils ont la charge.

---

## 11. Transferts internationaux de données

### 11.1 Aucun transfert

**Les données ne quittent pas votre réseau local.**

Il n'y a donc aucun transfert international de données.

### 11.2 Localisation des données

Toutes les données techniques restent :
- Sur votre smartphone (mémoire vive)
- Sur votre Bridge Philips Hue (sur votre réseau local)

**Aucune donnée n'est envoyée vers l'étranger ou vers des serveurs situés hors de l'Union Européenne.**

---

## 12. Modifications de la politique de confidentialité

### 12.1 Mises à jour

Le développeur se réserve le droit de modifier cette Politique de Confidentialité à tout moment.

**Raisons possibles de modification :**
- Évolution de la législation
- Ajout de nouvelles fonctionnalités
- Amélioration de la transparence
- Correction d'erreurs ou clarifications

### 12.2 Notification

En cas de modification substantielle :
- La nouvelle version sera publiée dans la documentation de l'application
- Un avertissement pourra être affiché lors d'une mise à jour de l'application
- La date de "Dernière mise à jour" en haut de ce document sera actualisée

### 12.3 Acceptation

**La poursuite de l'utilisation de l'application après modification de cette politique vaut acceptation des nouvelles conditions.**

Si vous n'acceptez pas les modifications, cessez d'utiliser l'application.

---

## 13. Conformité réglementaire

### 13.1 RGPD (Règlement Général sur la Protection des Données)

L'application est conçue dans le respect du **RGPD** (Règlement UE 2016/679).

**Principes respectés :**
- ✅ Minimisation des données (Art. 5.1.c)
- ✅ Limitation des finalités (Art. 5.1.b)
- ✅ Exactitude (Art. 5.1.d)
- ✅ Limitation de la conservation (Art. 5.1.e)
- ✅ Intégrité et confidentialité (Art. 5.1.f)
- ✅ Transparence (Art. 5.1.a)

### 13.2 Loi Informatique et Libertés

L'application respecte la loi française **Informatique et Libertés** (Loi n° 78-17 du 6 janvier 1978 modifiée).

### 13.3 ePrivacy

L'application respecte la directive **ePrivacy** (2002/58/CE) :
- Aucun cookie n'est déposé
- Aucun tracking n'est effectué
- Aucune donnée de communication n'est interceptée

### 13.4 COPPA (États-Unis)

Bien que l'application soit développée en France, elle respecte également le **COPPA** (Children's Online Privacy Protection Act) :
- Aucune donnée d'enfants de moins de 13 ans n'est collectée
- Aucune donnée personnelle n'est collectée, quel que soit l'âge

### 13.5 Déclaration CNIL

**Aucune déclaration CNIL n'est requise** pour cette application, car :
- Aucune donnée personnelle n'est collectée
- Aucun fichier de données personnelles n'est constitué
- Le traitement ne présente aucun risque pour les droits et libertés des personnes

---

## 14. Responsabilités et limites

### 14.1 Limitation de responsabilité

L'application est développée dans le cadre d'un projet pédagogique.

Le développeur :
- S'efforce de respecter votre vie privée au maximum
- Ne peut garantir une sécurité absolue (aucun système n'est 100% sécurisé)
- Ne peut être tenu responsable en cas de faille de sécurité de votre réseau Wi-Fi domestique

### 14.2 Sécurité du réseau

**La sécurité de vos données dépend en grande partie de la sécurité de votre réseau domestique.**

**Recommandations :**
- Sécurisez votre réseau Wi-Fi avec WPA2 ou WPA3
- Utilisez un mot de passe fort
- Changez le mot de passe par défaut de votre routeur
- Maintenez votre routeur et votre Bridge Philips Hue à jour

### 14.3 Responsabilité de l'utilisateur

L'utilisateur est responsable :
- De la sécurité de son réseau domestique
- De la protection de son smartphone (code PIN, reconnaissance faciale, etc.)
- De l'utilisation qu'il fait de l'application

---

## 15. Transparence et audit

### 15.1 Code source

Le code source de l'application peut être rendu accessible dans un cadre pédagogique ou de portfolio.

**Avantages :**
- ✅ Transparence totale sur le fonctionnement
- ✅ Vérification par des tiers possible
- ✅ Aucun code caché

### 15.2 Audit indépendant

L'application n'a pas fait l'objet d'un audit de sécurité indépendant professionnel (coût prohibitif pour un projet étudiant).

Néanmoins, la simplicité de l'architecture (aucun serveur, aucune collecte de données) limite considérablement les risques.

---

## 16. Contact et réclamations

### 16.1 Questions sur la confidentialité

Pour toute question concernant cette Politique de Confidentialité :

**Contact :** Via les canaux académiques d'Ynov (établissement où le projet a été réalisé)

**Délai de réponse :** Dans la mesure du possible, réponse sous 30 jours

### 16.2 Exercice de vos droits

Pour exercer vos droits RGPD, contactez le développeur via Ynov.

**Informations à fournir :**
- Votre demande précise (accès, rectification, effacement, etc.)
- Justification de votre identité si nécessaire

### 16.3 Réclamation auprès de la CNIL

Si vous estimez que vos droits ne sont pas respectés, vous pouvez déposer une réclamation auprès de la CNIL :

**CNIL**  
3 Place de Fontenoy  
TSA 80715  
75334 Paris Cedex 07  
Tél : 01 53 73 22 22  
Site web : https://www.cnil.fr  
Formulaire en ligne : https://www.cnil.fr/fr/plaintes

---

## 17. Résumé pour les utilisateurs

### 17.1 En bref

**Ce que vous devez retenir :**

✅ **Aucune donnée personnelle collectée** : Ni nom, ni email, ni localisation, ni quoi que ce soit qui vous identifie  
✅ **Tout reste en local** : Les données techniques (IP du Bridge, token) ne quittent jamais votre réseau  
✅ **Pas de compte utilisateur** : Aucune inscription requise  
✅ **Pas de publicité** : Aucun tracking publicitaire  
✅ **Pas d'analytics** : Nous ne savons pas comment vous utilisez l'application  
✅ **Pas de serveur externe** : L'application fonctionne entièrement en local  
✅ **Données temporaires uniquement** : Tout est effacé à la fermeture de l'application  
✅ **Respect du RGPD** : Conformité totale avec la réglementation européenne  
✅ **Transparence** : Cette politique décrit en détail notre approche  

### 17.2 Notre engagement

**Nous nous engageons à :**

🔒 Ne jamais collecter de données personnelles  
🔒 Ne jamais transmettre de données à des tiers  
🔒 Ne jamais monétiser vos données  
🔒 Respecter votre vie privée à 100%  
🔒 Être totalement transparent sur nos pratiques  

### 17.3 Votre contrôle

**Vous avez le contrôle total :**

👉 Fermez l'application → Toutes les données sont effacées  
👉 Désinstallez l'application → Plus aucune trace  
👉 Pas de compte à supprimer (il n'y en a pas)  
👉 Pas de données à exporter (il n'y en a pas)  

---

## 18. Glossaire

**Données personnelles :** Toute information se rapportant à une personne physique identifiée ou identifiable.

**RGPD :** Règlement Général sur la Protection des Données (UE 2016/679).

**Bridge Philips Hue :** Boîtier qui sert de hub central pour contrôler les lampes Philips Hue.

**API (Application Programming Interface) :** Interface permettant à des applications de communiquer entre elles.

**Token d'authentification :** Chaîne de caractères servant de clé d'accès pour authentifier les requêtes.

**Adresse IP locale :** Adresse identifiant un appareil sur un réseau local (ex: 192.168.1.50).

**Mémoire vive (RAM) :** Mémoire temporaire d'un appareil, effacée à l'extinction ou la fermeture d'une application.

**Stockage persistant :** Mémoire permanente conservant les données même après extinction de l'appareil.

**Analytics :** Outils de collecte et d'analyse de statistiques d'utilisation.

**Tracking :** Suivi de l'activité d'un utilisateur.

**CNIL :** Commission Nationale de l'Informatique et des Libertés (autorité française de protection des données).

**Privacy by Design :** Approche consistant à intégrer la protection de la vie privée dès la conception d'un système.

---

## 19. Versions et historique

### Version 1.0 - Janvier 2026

- ✅ Publication initiale de la Politique de Confidentialité
- ✅ Engagement de ne collecter aucune donnée personnelle
- ✅ Description détaillée du traitement des données techniques
- ✅ Conformité RGPD complète

---

## 20. Déclaration finale

**L'équipe de développement de TheForbiddenLamp (le développeur étudiant) s'engage solennellement à respecter votre vie privée.**

Cette Politique de Confidentialité reflète notre engagement à ne collecter aucune donnée personnelle et à respecter le principe de minimisation des données.

Si vous avez des questions ou des préoccupations concernant votre vie privée, n'hésitez pas à nous contacter.

**Merci de votre confiance.**

---

**En utilisant l'application TheForbiddenLamp, vous reconnaissez avoir lu, compris et accepté cette Politique de Confidentialité.**

---

*Politique de Confidentialité - TheForbiddenLamp v1.0 - Janvier 2026*

*Conformité RGPD | Conformité Loi Informatique et Libertés | Zero Data Collection*
