
# 🚀 API REST avec Node.js, Express, TypeScript, TypeORM & PostgreSQL

---

# 📌 Objectif du projet

Ce projet est un **cours pratique complet** pour apprendre à utiliser :

- Node.js
- Express
- TypeScript
- TypeORM
- PostgreSQL
- Variables d’environnement (.env)

À la fin, tu comprendras :

✔️ Comment fonctionne TypeORM  
✔️ Comment créer des entités (tables)  
✔️ Comment faire du CRUD proprement  
✔️ Comment connecter PostgreSQL  
✔️ Comment structurer un projet backend professionnel  

---

# 📚 1️⃣ Qu’est-ce qu’un ORM ?

ORM signifie **Object Relational Mapper**.

Un ORM permet de manipuler une base de données relationnelle
en utilisant des objets JavaScript/TypeScript au lieu d’écrire du SQL brut.

### Exemple SQL classique :

```sql
SELECT * FROM users WHERE id = 1;
````

### Avec TypeORM :

```ts
userRepository.findOneBy({ id: 1 })
```

Avantages :

* Code plus lisible
* Typage fort avec TypeScript
* Gestion simplifiée des relations
* Moins d’erreurs SQL
* Architecture propre

---

# 🏗️ 2️⃣ Architecture du projet

```
src/
 ├── app.ts
 ├── server.ts
 ├── data-source.ts
 ├── entity/
 │     └── User.ts
 ├── controller/
 │     └── user.controller.ts
 └── routes/
       └── user.routes.ts
```

## Explication de chaque dossier :

### entity/

Contient les entités = les tables de la base de données.

### controller/

Contient la logique métier (CRUD).

### routes/

Définit les endpoints HTTP.

### data-source.ts

Configure la connexion à PostgreSQL.

### app.ts

Configure Express.

### server.ts

Démarre le serveur et initialise la base de données.

---

# ⚙️ 3️⃣ Installation du projet

## 1️⃣ Cloner le projet

```bash
git clone https://github.com/ton-username/nom-du-repo.git
cd nom-du-repo
```

## 2️⃣ Installer les dépendances

```bash
npm install
```

---

# 📦 4️⃣ Dépendances utilisées

* express → serveur HTTP
* typeorm → ORM
* pg → driver PostgreSQL
* reflect-metadata → nécessaire pour les décorateurs
* dotenv → gestion des variables d’environnement
* typescript → typage
* ts-node-dev → hot reload

---

# 🔐 5️⃣ Variables d’environnement

Pourquoi utiliser un fichier `.env` ?

Pour :

* Ne pas exposer les mots de passe
* Faciliter le déploiement
* Séparer la config du code

## Exemple de fichier `.env`

```
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=typeorm_demo
```

⚠️ IMPORTANT :
Ne jamais envoyer `.env` sur GitHub.

Dans `.gitignore` :

```
.env
node_modules
dist
```

---

# 🗄️ 6️⃣ Configuration PostgreSQL

Créer la base de données :

```sql
CREATE DATABASE typeorm_demo;
```

---

# 🔌 7️⃣ Configuration TypeORM

## data-source.ts

```ts
import "reflect-metadata"
import { DataSource } from "typeorm"
import { User } from "./entity/User"

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  logging: false,
  entities: [User],
})
```

## Explication :

* type → type de base de données
* synchronize → crée automatiquement les tables (DEV seulement)
* entities → liste des entités

⚠️ En production, utiliser des migrations.

---

# 👤 8️⃣ Création d’une entité

## entity/User.ts

```ts
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class User {

  @PrimaryGeneratedColumn()
  id: number

  @Column()
  name: string

  @Column({ unique: true })
  email: string

  @Column({ default: true })
  isActive: boolean
}
```

## Explication des décorateurs :

* @Entity() → transforme la classe en table
* @PrimaryGeneratedColumn() → clé primaire auto-incrémentée
* @Column() → colonne simple
* unique → contrainte d’unicité
* default → valeur par défaut

---

# 📦 9️⃣ Repository et CRUD

TypeORM fonctionne avec des repositories.

```ts
const userRepository = AppDataSource.getRepository(User)
```

## CREATE

```ts
const user = userRepository.create(req.body)
await userRepository.save(user)
```

## READ

```ts
userRepository.find()
```

## UPDATE

```ts
await userRepository.update(id, { name: "New Name" })
```

## DELETE

```ts
await userRepository.delete(id)
```

---

# 🌐 🔟 Configuration Express

## app.ts

```ts
import express from "express"
import userRoutes from "./routes/user.routes"

const app = express()

app.use(express.json())
app.use("/users", userRoutes)

export default app
```

---

## server.ts

```ts
import "dotenv/config"
import app from "./app"
import { AppDataSource } from "./data-source"

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected")

    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`)
    })
  })
  .catch((error) => console.log(error))
```

---

# ▶️ 1️⃣1️⃣ Lancer le projet

```bash
npm run dev
```

Résultat attendu :

```
Database connected
Server running on port 3000
```

---

# 🧪 1️⃣2️⃣ Tester l’API

## POST /users

```json
{
  "name": "John",
  "email": "john@example.com"
}
```

## GET /users

Retourne tous les utilisateurs.

---

# 🧠 1️⃣3️⃣ Ce que tu as appris

✔️ Comprendre un ORM
✔️ Créer une entité
✔️ Configurer PostgreSQL
✔️ Utiliser des variables d’environnement
✔️ Structurer un projet backend
✔️ Faire du CRUD proprement

---

# 🚀 1️⃣4️⃣ Améliorations possibles

* Relations OneToMany / ManyToOne
* Validation avec class-validator
* Architecture avec Service Layer
* Authentification JWT
* Migrations TypeORM
* Dockerisation
* Tests unitaires

---

# 🏁 Conclusion

Ce projet constitue une base solide pour :

* Un portfolio
* Un projet professionnel
* Une montée en compétence backend
* Une préparation aux entretiens techniques

Il peut évoluer vers une architecture production-ready avec migrations, sécurité et modularité avancée.

---


