# Ma Collection de Parfums — Projet MERN

Application CRUD simple pour gérer une collection de parfums (nom, marque, prix, description).

## Structure du projet

```
parfum-mern/
├── client/          → Frontend React (Vite)
├── server/          → Backend Node.js/Express + MongoDB
└── .gitignore
```

## 1. Lancer le projet en LOCAL (développement)

### Backend

```bash
cd server
npm install
```

Crée un fichier `.env` à la racine de `server/` (copie `.env.example` et remplis-le) :

```
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority
```

Lance le serveur :

```bash
npm run dev
```

Le backend tourne sur `http://localhost:5000`.

### Frontend

Dans un autre terminal :

```bash
cd client
npm install
npm run dev
```

Le frontend tourne sur `http://localhost:5173` et appelle automatiquement l'API sur le port 5000 (voir `client/src/config.js`).

## 2. Préparer le projet pour la PRODUCTION (avant Azure)

Build le frontend :

```bash
cd client
npm run build
```

Cela crée un dossier `client/dist`. Copie son contenu dans `server/public` :

```bash
# Depuis la racine du projet
cp -r client/dist/* server/public/
```

Le serveur Express (`server/index.js`) sert déjà ce dossier `public` automatiquement et gère le routing React. Une fois ça fait, en lançant juste `npm start` dans `server/`, tu as toute l'appli (front + back) sur un seul port.

## 3. Routes API disponibles

| Méthode | Route              | Description                  |
|---------|---------------------|-------------------------------|
| GET     | /api/parfums         | Liste tous les parfums        |
| GET     | /api/parfums/:id     | Récupère un parfum            |
| POST    | /api/parfums         | Crée un parfum                |
| PUT     | /api/parfums/:id     | Met à jour un parfum          |
| DELETE  | /api/parfums/:id     | Supprime un parfum            |

Exemple de body pour POST/PUT :

```json
{
  "nom": "Sauvage",
  "marque": "Dior",
  "prix": 12000,
  "description": "Un parfum frais et boisé"
}
```
