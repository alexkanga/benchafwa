# GUIDE DE DÉPLOIEMENT - AFWABENCH

**Version:** 1.0.0
**Date:** $(date +'%d/%m/%Y')
**Plateforme:** AfwaBench - AAEA Benchmarking Platform

---

## TABLE DES MATIÈRES

1. [Prérequis](#prérequis)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Base de Données](#base-de-données)
5. [Données de Test](#données-de-test)
6. [Développement](#développement)
7. [Production](#production)
8. [Dépannage](#dépannage)

---

## PRÉREQUIS

### Système Requis

| Composant | Version Minimum | Version Recommandée |
|-----------|-----------------|---------------------|
| Node.js | 18.x | 20.x LTS |
| Bun | 1.x | 1.x Latest |
| SQLite | 3.x | 3.x Latest |
| RAM | 2 GB | 4 GB+ |
| Espace Disque | 2 GB | 10 GB+ |

### Logiciels Requis

```bash
# Installer Bun (alternative à Node.js)
curl -fsSL https://bun.sh/install | bash

# Ou installer Node.js + npm
# https://nodejs.org/
```

---

## INSTALLATION

### 1. Cloner le Projet

```bash
git clone <repository-url>
cd my-project
```

### 2. Installer les Dépendances

```bash
# Avec Bun (recommandé)
bun install

# Avec npm
npm install
```

### 3. Configuration de l'Environnement

Créer le fichier `.env` à la racine du projet :

```bash
# Base de données
DATABASE_URL="file:./db/custom.db"

# Variables d'environnement (optionnel)
NODE_ENV="development"
```

---

## BASE DE DONNÉES

### Initialiser la Base de Données

```bash
# Générer le client Prisma
bun run db:generate

# Synchroniser le schéma avec la base de données
bun run db:push
```

### Réinitialiser la Base de Données (si nécessaire)

```bash
# Réinitialiser complètement (ATTENTION: efface toutes les données)
bun run db:reset
```

---

## DONNÉES DE TEST

### Charger les Données de Test

Le projet inclut un script de seed pour charger des données réalistes :

```bash
# Exécuter le script de seed
bun run seed-data.ts

# Ou avec ts-node (si disponible)
bunx ts-node seed-data.ts
```

Ce script crée :
- 1 continent (Afrique)
- 6 pays
- 6 régions
- 3 catégories d'opérateurs
- 7 opérateurs (SODECI, ONEE, ONEP, SDE, ONAS, GWCL, NWSC)
- 5 familles KPI
- 8 KPIs
- 3 formules d'abonnement (Bronze 50€, Silver 75€, Gold 100€)
- 3 slides d'accueil
- 4 sections d'accueil
- 5 abonnés
- 4 administrateurs
- 112 valeurs KPI

---

## DÉVELOPPEMENT

### Démarrer le Serveur de Développement

```bash
# Démarrer le serveur de développement
bun run dev
```

Le serveur sera accessible sur : http://localhost:3000

### Fonctionnalités Disponibles en Mode Dév

- ✅ Hot Module Replacement (HMR)
- ✅ Source maps
- ✅ Messages d'erreur détaillés
- ✅ Redémarrage automatique
- ✅ Logs dans `dev.log`

### Vérifier les Logs

```bash
# Voir les logs du serveur de développement
tail -f dev.log
```

---

## PRODUCTION

### 1. Compiler le Projet

```bash
# Compiler pour la production
bun run build
```

**Résultat attendu :**
- Dossier `.next` créé avec les fichiers compilés
- 0 erreur de compilation
- Toutes les routes générées

### 2. Démarrer le Serveur de Production

```bash
# Démarrer le serveur en mode production
bun run start
```

Le serveur sera accessible sur : http://localhost:3000

### 3. Vérifier les Logs

```bash
# Voir les logs du serveur de production
tail -f server.log
```

### 4. Vérifier que Tout Fonctionne

```bash
# Test des pages principales
curl http://localhost:3000/
curl http://localhost:3000/catalogue
curl http://localhost:3000/admin
```

---

## DÉPLOIEMENT SUR VPS / CLOUD

### Option 1: VPS Simple (DigitalOcean, Vultr, Linode)

#### Étape 1: Connexion au Serveur

```bash
ssh user@your-server-ip
```

#### Étape 2: Installer les Prérequis

```bash
# Installer Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Installer Bun (optionnel)
curl -fsSL https://bun.sh/install | bash

# Installer Git
sudo apt-get install -y git

# Installer PM2 (gestionnaire de processus)
sudo npm install -g pm2
```

#### Étape 3: Cloner le Projet

```bash
cd /var/www
git clone <repository-url> afwabench
cd afwabench

# Installer les dépendances
bun install
```

#### Étape 4: Configuration de l'Environnement

```bash
# Créer le fichier .env
nano .env

# Contenu :
DATABASE_URL="file:./db/custom.db"
NODE_ENV="production"
```

#### Étape 5: Initialiser la Base de Données

```bash
bun run db:generate
bun run db:push

# Optionnel : Charger les données de test
bun run seed-data.ts
```

#### Étape 6: Build et Démarrage

```bash
# Compiler le projet
bun run build

# Démarrer avec PM2
pm2 start bun --name "afwabench" -- start

# Voir les logs
pm2 logs afwabench

# Voir le statut
pm2 status
```

#### Étape 7: Configuration du Reverse Proxy (Nginx)

```bash
# Créer la configuration Nginx
sudo nano /etc/nginx/sites-available/afwabench

# Contenu :
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Activer le site :

```bash
sudo ln -s /etc/nginx/sites-available/afwabench /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### Étape 8: HTTPS avec Let's Encrypt

```bash
# Installer Certbot
sudo apt-get install -y certbot python3-certbot-nginx

# Obtenir le certificat
sudo certbot --nginx -d your-domain.com

```

---

### Option 2: Vercel (Plateforme Serverless)

#### Étape 1: Installer Vercel CLI

```bash
bun install -g vercel
```

#### Étape 2: Déployer

```bash
# Dans le répertoire du projet
vercel

# Suivre les instructions :
# - Se connecter à Vercel
# - Sélectionner le projet
# - Confirmer les paramètres
```

**Note:** Vercel nécessite une base de données externe car le système de fichiers n'est pas persistant.

---

### Option 3: Docker

#### Étape 1: Créer le Dockerfile

Créer un fichier `Dockerfile` à la racine :

```dockerfile
FROM oven/bun:1

WORKDIR /app

# Copier les fichiers de package
COPY package.json bun.lockb ./

# Installer les dépendances
RUN bun install

# Copier le reste du projet
COPY . .

# Générer le client Prisma
RUN bun run db:generate

# Compiler pour la production
RUN bun run build

# Exposer le port
EXPOSE 3000

# Démarrer le serveur
CMD ["bun", "start"]
```

#### Étape 2: Créer le .dockerignore

```
.next
node_modules
.git
db
dev.log
server.log
```

#### Étape 3: Build et Run

```bash
# Builder l'image Docker
docker build -t afwabench .

# Démarrer le conteneur
docker run -d -p 3000:3000 --name afwabench afwabench

# Voir les logs
docker logs -f afwabench
```

---

### Option 4: Railway / Render / Fly.io

Ces plateformes gèrent automatiquement le déploiement. Il suffit de :

1. Connecter le repository Git
2. Configurer les variables d'environnement :
   - `DATABASE_URL` : `file:./db/custom.db`
   - `NODE_ENV` : `production`
3. Deployer

**Note:** Ces plateformes nécessitent une base de données externe (PostgreSQL, MySQL) pour la production.

---

## DÉPANNAGE

### Erreur 1: "Cannot find module"

```bash
# Solution : Réinstaller les dépendances
rm -rf node_modules bun.lockb
bun install
```

### Erreur 2: "Database connection failed"

```bash
# Solution : Vérifier la DATABASE_URL et régénérer le client
bun run db:generate
bun run db:push
```

### Erreur 3: "Port 3000 already in use"

```bash
# Solution : Tuer le processus sur le port 3000
# Sur Linux/Mac
lsof -ti:3000 | xargs kill

# Ou utiliser un autre port
PORT=3001 bun run dev
```

### Erreur 4: "Build failed"

```bash
# Solution : Nettoyer et rebuild
rm -rf .next
bun run build
```

### Erreur 5: "Page not found"

```bash
# Solution : Vérifier que le build est réussi
bun run build

# Vérifier les routes
ls -la .next/server/app/
```

### Erreur 6: "API returns 404"

```bash
# Solution : Vérifier la base de données
bun run db:push

# Vérifier les routes API
curl http://localhost:3000/api/admin/subscribers
```

---

## COMMANDES UTILES

### Scripts Disponibles

| Commande | Description |
|----------|-------------|
| `bun run dev` | Démarrer le serveur de développement |
| `bun run build` | Compiler pour la production |
| `bun run start` | Démarrer le serveur de production |
| `bun run lint` | Vérifier le code avec ESLint |
| `bun run db:push` | Synchroniser le schéma avec la DB |
| `bun run db:generate` | Générer le client Prisma |
| `bun run db:migrate` | Exécuter les migrations |
| `bun run db:reset` | Réinitialiser la base de données |

### Vérification de l'État

```bash
# Vérifier si le serveur tourne
ps aux | grep next

# Vérifier les ports ouverts
netstat -tulpn | grep 3000

# Vérifier la taille du dossier de build
du -sh .next/

# Vérifier la base de données
ls -lh db/
```

---

## OPTIMISATIONS RECOMMANDÉES

### 1. Base de Données

Pour la production, migrer de SQLite vers PostgreSQL :

1. Créer une base PostgreSQL sur votre hébergeur
2. Modifier le `.env` :

```bash
DATABASE_URL="postgresql://user:password@host:5432/database"
```

3. Installer le client PostgreSQL :

```bash
bun add @prisma/client@latest
bun add prisma@latest
```

4. Mettre à jour `prisma/schema.prisma` :

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

### 2. Caching

Implémenter un cache côté serveur avec Redis ou Vercel KV.

### 3. CDN

Utiliser un CDN pour les fichiers statiques :
- Vercel (automatique)
- Cloudflare
- AWS CloudFront

### 4. Monitoring

Ajouter des outils de monitoring :
- Sentry (erreurs)
- Google Analytics (analytics)
- Uptime Robot (disponibilité)

---

## SÉCURITÉ

### Variables d'Environnement

Ne JAMAIS committer les fichiers contenant des secrets :

```gitignore
.env
.env.local
.env.production
```

### HTTPS

Toujours utiliser HTTPS en production avec Let's Encrypt ou un certificat SSL commercial.

### Mises à Jour

Garder les dépendances à jour :

```bash
bun update
bun audit
```

---

## SUPPORT

### Documentation

- Next.js : https://nextjs.org/docs
- Prisma : https://www.prisma.io/docs
- Bun : https://bun.sh/docs

### Communauté

- StackOverflow : https://stackoverflow.com
- GitHub Issues : Créer une issue dans le repository

---

## CHECKLIST DE DÉPLOIEMENT

Avant de déployer en production, vérifier :

- [ ] Code à jour avec la dernière version
- [ ] Tests unitaires passent
- [ ] Tests UAT passent
- [ ] Variables d'environnement configurées
- [ ] Base de données migrée
- [ ] HTTPS configuré
- [ ] Monitoring en place
- [ ] Backup automatique configuré
- [ ] Plan de rollback prêt

---

**Dernière mise à jour:** $(date +'%d/%m/%Y')
**Version:** 1.0.0
