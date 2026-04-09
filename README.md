# SAEHub

Application mobile pour consulter, classer et ajouter des SAE du BUT MMI.

## Presentation

SAEHub est un projet etudiant compose d'une application mobile et d'une API backend.
L'application permet de parcourir les SAE existantes, de consulter leur detail, d'afficher un classement et d'en ajouter de nouvelles via un formulaire protege par connexion.

## Fonctionnalites

- liste des SAE avec apercu (contexte, dates, annee/semestre)
- detail d'une SAE (description, groupes, AC, galerie d'images)
- classement des SAE
- ajout d'une SAE avec groupes, AC et upload d'images
- authentification simple pour proteger l'ajout

## Stack technique

| Partie | Technologies |
|--------|-------------|
| Backend | Java 21, Spring Boot 4, Spring Data JPA, H2 |
| Mobile | Expo 55, React Native, TypeScript, React Navigation, Axios |

## Structure du projet

```
backend/   API REST Spring Boot + base H2 locale
mobile/    Application Expo / React Native
```

## Prerequis

- Java 21
- Node.js + npm

## Installation et lancement

### Backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

L'API demarre sur `http://localhost:8080/api`.

### Mobile

```powershell
cd mobile
npm install
npm start
```

Ouvrir ensuite l'app via Expo (web, emulateur ou QR code sur telephone).

> Si le mobile tourne sur un telephone physique, remplacer `localhost` par l'IP locale du PC :
> ```powershell
> $env:EXPO_PUBLIC_API_URL="http://192.168.1.xx:8080/api"
> npm start
> ```

## Connexion

- identifiant : `admin`
- mot de passe : `1234`

## Base de donnees

Le projet utilise H2, une base de donnees fichier embarquee (pas de serveur externe).

Les donnees sont stockees dans `backend/data/saedb.mv.db`.
Au demarrage, Spring Boot ouvre ce fichier et Hibernate met a jour le schema automatiquement.

La console H2 est accessible sur `http://localhost:8080/h2-console` (user `sa`, pas de mot de passe).

> Quand on clone le projet, on recupere la meme base de depart.
> Les images uploadees (`backend/uploads/`) ne sont pas incluses dans le depot Git.

## Organisation du code

### Backend

| Dossier | Role |
|---------|------|
| `controller/` | Routes REST |
| `service/` | Logique metier |
| `model/` | Entites JPA |
| `repository/` | Acces base de donnees |

### Mobile

| Dossier | Role |
|---------|------|
| `src/api/` | Appels HTTP vers le backend |
| `src/context/` | Contexte d'authentification |
| `src/screens/` | Ecrans de l'application |
| `src/theme/` | Couleurs et typographie |

## Auteurs

Projet realise par Yohan SOM & Alexandre LOPERE.