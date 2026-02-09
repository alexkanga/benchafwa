# GUIDE DÉMARRAGE RAPIDE - AFWABENCH

**Pour les utilisateurs qui veulent déployer rapidement**

---

## 🚀 DÉMARRAGE EN 3 ÉTAPES

### ÉTAPE 1: INSTALLER LES DÉPENDANCES

```bash
# Depuis la racine du projet
bun install
```

### ÉTAPE 2: CONFIGURER LA BASE DE DONNÉES

```bash
# Générer le client Prisma
bun run db:generate

# Synchroniser le schéma
bun run db:push
```

### ÉTAPE 3: DÉMARRER

```bash
# Pour le développement
bun run dev

# OU pour la production
bun run build
bun run start
```

---

## 📦 DÉPLOIEMENT SIMPLE

### Option A: Mode Développement (le plus simple)

```bash
# 1. Installer les dépendances
bun install

# 2. Configurer la base de données
bun run db:generate
bun run db:push

# 3. Charger les données de test (optionnel)
bun run seed-data.ts

# 4. Démarrer
bun run dev
```

Accès : http://localhost:3000

---

### Option B: Mode Production

```bash
# 1. Installer les dépendances
bun install

# 2. Configurer la base de données
bun run db:generate
bun run db:push

# 3. Charger les données de test (optionnel)
bun run seed-data.ts

# 4. Compiler
bun run build

# 5. Démarrer le serveur production
bun run start
```

Accès : http://localhost:3000

---

## 🐛 PROBLÈMES COURANTS

### Problème 1: "Cannot find module 'prisma'"

**Solution:**
```bash
bun run db:generate
```

### Problème 2: "Port 3000 already in use"

**Solution:**
```bash
# Tuer le processus sur le port 3000
pkill -f "next"

# Réessayer
bun run dev
```

### Problème 3: "Build failed"

**Solution:**
```bash
# Nettoyer et rebuild
rm -rf .next
bun run build
```

### Problème 4: "Database connection failed"

**Solution:**
```bash
# Recréer la base de données
rm -f db/custom.db
bun run db:push
```

### Problème 5: "Page shows 500 error"

**Solution:**
```bash
# Vérifier les logs
tail -50 dev.log

# Vérifier la base de données
bun run db:push
```

---

## 📋 COMMANDES UTILES

```bash
# Développement
bun run dev              # Démarrer le serveur de dev
bun run lint             # Vérifier le code
tail -f dev.log          # Voir les logs

# Base de données
bun run db:push          # Synchroniser la base de données
bun run db:reset         # Réinitialiser la base
bun run seed-data.ts      # Charger les données de test

# Production
bun run build            # Compiler le projet
bun run start            # Démarrer en production
tail -f server.log        # Voir les logs de production

# Tests
bun run run-uat-tests.ts # Exécuter les tests UAT

# Nettoyage
rm -rf .next            # Supprimer les fichiers de build
rm -rf node_modules     # Réinstaller les dépendances
```

---

## 🎯 CE QUI EST DISPONIBLE APRÈS DÉPLOIEMENT

### Frontend (Utilisateurs)
- ✅ Page d'accueil complète
- ✅ Page catalogue des indicateurs
- ✅ Page opérateurs
- ✅ Page benchmark
- ✅ Page inscription
- ✅ Page détails opérateur

### Administration
- ✅ Dashboard avec KPIs
- ✅ Gestion des abonnés (CRUD)
- ✅ Gestion des opérateurs (CRUD)
- ✅ Gestion des catégories (CRUD)
- ✅ Gestion des familles KPI (CRUD)
- ✅ Gestion des KPIs (CRUD)
- ✅ Gestion des données KPI (workflow validation)
- ✅ Paramétrage page accueil
- ✅ Paramétrage formules abonnement
- ✅ Paramétrage localisations
- ✅ Gestion des administrateurs

### Données de Test
- ✅ 1 continent (Afrique)
- ✅ 6 pays africains
- ✅ 7 opérateurs réels
- ✅ 5 familles KPI
- ✅ 8 KPIs détaillés
- ✅ 5 abonnés
- ✅ 4 administrateurs
- ✅ 112 valeurs KPI

---

## 🔗 LIENS UTILES

- **Accès à l'application** : http://localhost:3000
- **Admin** : http://localhost:3000/admin
- **Guide de déploiement complet** : `DEPLOYMENT_GUIDE.md`
- **Tests UAT** : `UAT_FINAL_REPORT.md`
- **Scénarios de test** : `UAT_SCENARIOS.md`

---

## ✅ VÉRIFICATION

Une fois déployé, vérifiez :

```bash
# Test la page d'accueil
curl http://localhost:3000/

# Test l'API
curl http://localhost:3000/api/admin/subscribers

# Test l'admin
curl http://localhost:3000/admin
```

**Résultat attendu :** HTTP 200 OK

---

## 🎉 VOUS ÊTES PRÊTS !

Si tout fonctionne, vous devriez voir :

1. ✅ Le serveur démarré
2. ✅ L'accès à http://localhost:3000
3. ✅ L'interface admin fonctionnelle
4. ✅ Les données de test chargées

**Bonne utilisation d'AfwaBench !** 🚀

---

**Besoin d'aide ?** Consultez le `DEPLOYMENT_GUIDE.md` pour plus de détails.
