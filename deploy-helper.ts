#!/usr/bin/env bun
/**
 * Script d'Aide au Déploiement - AfwaBench
 * Usage: bun deploy-helper.ts [dev|build|start|test|clean]
 */

import { spawnSync } from 'child_process';

const commands = {
  dev: 'bun run dev',
  build: 'bun run build',
  start: 'bun run start',
  db: 'bun run db:push',
  seed: 'bun run seed-data.ts',
  lint: 'bun run lint',
  clean: 'rm -rf .next node_modules',
  test: 'bun run run-uat-tests.ts',
  stop: 'pkill -f "next start" || pkill -f "next dev"',
  logs: 'tail -f dev.log',
  status: 'ps aux | grep -E "next|bun" | grep -v grep',
};

function runCommand(command: string, description: string) {
  console.log(`\n${'='.repeat(70)}`);
  console.log(`🔧 ${description}`);
  console.log('='.repeat(70));

  const result = spawnSync('bash', ['-c', command], {
    stdio: 'inherit',
    cwd: process.cwd(),
  });

  if (result.status !== 0) {
    console.error(`\n❌ Erreur: Commande "${command}" a échoué avec le code ${result.status}`);
    process.exit(1);
  }

  console.log(`\n✅ Succès: ${description}`);
}

function showHelp() {
  console.log(`
🚀 AfwaBench - Helper de Déploiement

Usage:
  bun deploy-helper.ts <commande>

Commandes disponibles:
  dev      - Démarrer le serveur de développement
  build    - Compiler le projet pour la production
  start     - Démarrer le serveur de production
  db        - Synchroniser la base de données
  seed      - Charger les données de test
  lint      - Vérifier le code avec ESLint
  clean     - Nettoyer les fichiers de build
  test      - Exécuter les tests UAT
  stop      - Arrêter le serveur
  logs      - Voir les logs du serveur
  status    - Vérifier si le serveur tourne
  help      - Afficher cette aide

Exemples:
  bun deploy-helper.ts dev          # Démarrer en mode développement
  bun deploy-helper.ts build        # Compiler pour la production
  bun deploy-helper.ts start        # Démarrer le serveur production
  bun deploy-helper.ts seed         # Charger les données de test
  bun deploy-helper.ts clean build  # Nettoyer et builder
`);
}

// Menu interactif
function showMenu() {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║                    AFWABENCH - MENU DÉPLOIEMENT                   ║
╠══════════════════════════════════════════════════════════════╣
║                                                                  ║
║  1) dev     - Démarrer le serveur de développement            ║
║  2) build   - Compiler le projet pour la production             ║
║  3) start   - Démarrer le serveur de production               ║
║  4) db      - Synchroniser la base de données                  ║
║  5) seed    - Charger les données de test                     ║
║  6) lint    - Vérifier le code avec ESLint                    ║
║  7) clean   - Nettoyer les fichiers de build                  ║
║  8) test    - Exécuter les tests UAT                        ║
║  9) stop    - Arrêter le serveur                               ║
║  10) logs    - Voir les logs du serveur                        ║
║  11) status  - Vérifier si le serveur tourne                   ║
║  12) help    - Afficher l'aide                                  ║
║  13) quit    - Quitter                                          ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════╝
  `);
}

function runInteractive() {
  const readline = require('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question('Choisissez une option (1-13): ', (answer: string) => {
    const choice = answer.trim();

    switch (choice) {
      case '1':
        runCommand(commands.dev, 'Démarrage du serveur de développement');
        break;
      case '2':
        runCommand(commands.build, 'Compilation du projet pour la production');
        break;
      case '3':
        runCommand(commands.start, 'Démarrage du serveur de production');
        break;
      case '4':
        runCommand(commands.db, 'Synchronisation de la base de données');
        break;
      case '5':
        runCommand(commands.seed, 'Chargement des données de test');
        break;
      case '6':
        runCommand(commands.lint, 'Vérification du code avec ESLint');
        break;
      case '7':
        runCommand(commands.clean, 'Nettoyage des fichiers de build');
        break;
      case '8':
        runCommand(commands.test, 'Exécution des tests UAT');
        break;
      case '9':
        runCommand(commands.stop, 'Arrêt du serveur');
        break;
      case '10':
        runCommand(commands.logs, 'Affichage des logs du serveur');
        break;
      case '11':
        console.log('\n📊 Statut du serveur:');
        console.log(commands.status);
        break;
      case '12':
        showHelp();
        break;
      case '13':
        console.log('\n👋 Au revoir !');
        rl.close();
        process.exit(0);
      default:
        console.log('\n❌ Option invalide. Veuillez choisir entre 1 et 13.');
        rl.close();
        process.exit(1);
    }

    rl.close();
  });
}

// Point d'entrée
const args = process.argv.slice(2);

if (args.length === 0) {
  showMenu();
  runInteractive();
} else {
  const command = args[0].toLowerCase();

  switch (command) {
    case 'dev':
      runCommand(commands.dev, 'Démarrage du serveur de développement');
      break;
    case 'build':
      runCommand(commands.build, 'Compilation du projet pour la production');
      break;
    case 'start':
      runCommand(commands.start, 'Démarrage du serveur de production');
      break;
    case 'db':
      runCommand(commands.db, 'Synchronisation de la base de données');
      break;
    case 'seed':
      runCommand(commands.seed, 'Chargement des données de test');
      break;
    case 'lint':
      runCommand(commands.lint, 'Vérification du code avec ESLint');
      break;
    case 'clean':
      runCommand(commands.clean, 'Nettoyage des fichiers de build');
      break;
    case 'test':
      runCommand(commands.test, 'Exécution des tests UAT');
      break;
    case 'stop':
      runCommand(commands.stop, 'Arrêt du serveur');
      break;
    case 'logs':
      runCommand(commands.logs, 'Affichage des logs du serveur');
      break;
    case 'status':
      console.log('\n📊 Statut du serveur:');
      console.log(commands.status);
      break;
    case 'help':
      showHelp();
      break;
    default:
      console.log(`\n❌ Commande inconnue: ${command}`);
      showHelp();
      process.exit(1);
  }
}
