# 🚗 Application de Covoiturage (Carpooling App)

![Java](https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.4.10-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-20-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

Bienvenue dans le projet **Application de Covoiturage**, une solution complète Full Stack pour la gestion de covoiturage, connectant conducteurs et passagers dans une interface moderne et sécurisée.

Ce projet est divisé en deux parties principales :
- **Backend** : Une API robuste développée avec **Spring Boot**.
- **Frontend** : Une interface utilisateur dynamique développée avec **Angular**.

---

## 🚀 Fonctionnalités Clés

### 👤 Gestion des Utilisateurs
- Inscription et authentification sécurisée (JWT).
- Rôles distincts : **Conducteur** et **Passager**.
- Gestion de profil utilisateur.

### 🛣️ Gestion des Trajets (Pour les Conducteurs)
- Proposer un nouveau trajet (Ville de départ, Arrivée, Date, Prix, Places).
- Gérer ses voitures.
- Consulter et annuler ses trajets proposés.

### 🎫 Réservations (Pour les Passagers)
- Rechercher des trajets disponibles par ville ou date.
- Réserver une place sur un trajet.
- Consulter l'historique des réservations.
- Annuler une réservation.

---

## 🛠️ Stack Technique

### Backend (`/gestionProjetsApp`)
- **Framework** : Spring Boot 3.4.10
- **Langage** : Java 17
- **Base de Données** : MySQL
- **Sécurité** : Spring Security & JSON Web Tokens (JWT)
- **ORM** : Hibernate / Spring Data JPA
- **Outils** : Lombok, Maven

### Frontend (`/FrontEnd`)
- **Framework** : Angular 20
- **Design** : Bootstrap 5.3 & ng-bootstrap
- **Notifications** : ngx-toastr
- **Gestion des Dates** : date-fns

---

## ⚙️ Prérequis

Avant de commencer, assurez-vous d'avoir installé :
- **Java JDK 17** ou supérieur.
- **Node.js** (v18 ou supérieur recommandé) et **npm**.
- **MySQL** (Serveur de base de données).
- **Maven** (Optionnel si vous utilisez le wrapper `mvnw`).
- **Angular CLI** (`npm install -g @angular/cli`).

---

## 🔐 Variables d’Environnement

Avant de lancer l’application, configurez les variables suivantes :

### Backend
- `JWT_SECRET` : Clé secrète utilisée pour signer les tokens JWT
- `DB_USERNAME` : Nom d’utilisateur MySQL
- `DB_PASSWORD` : Mot de passe MySQL

---

## 📥 Installation et Démarrage

### 1. Configuration de la Base de Données
Créez une base de données MySQL vide nommée `BDCovoiturage`.
Le Backend se chargera de créer les tables automatiquement au premier démarrage.

### 2. Démarrage du Backend (Spring Boot)
1. Ouvrez un terminal dans le dossier `gestionProjetsApp`.
2. Installez les dépendances et compilez le projet :
   ```bash
   mvn clean install
   ```
3. Lancez l'application :
   ```bash
   mvn spring-boot:run
   ```
   🚀 Le serveur backend démarrera sur `http://localhost:8080`.

### 3. Démarrage du Frontend (Angular)
1. Ouvrez un nouveau terminal dans le dossier `FrontEnd`.
2. Installez les dépendances Node.js :
   ```bash
   npm install
   ```
3. Lancez le serveur de développement :
   ```bash
   ng serve
   ```
   🌐 L'application sera accessible sur `http://localhost:4200`.

---

## 🔗 Structure du Projet

```
Carpooling/
├── FrontEnd/              # Code source de l'application Angular
│   ├── src/
│   ├── angular.json
│   └── package.json
│
├── gestionProjetsApp/     # Code source de l'API Spring Boot
│   ├── src/main/java/     # Controlleurs, Services, Modèles
│   ├── src/main/resources/# Configuration (application.properties)
│   └── pom.xml
│
└── README.md              # Documentation globale (ce fichier)
```

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une *issue* ou une *pull request* pour proposer des améliorations.

## 📄 Licence

Ce projet est sous licence MIT.
