#!/usr/bin/env bun
/**
 * Script de Vérification Finale de Déploiement
 * Vérifie que tous les composants sont prêts pour le déploiement
 */

const BASE_URL = 'http://localhost:3000';

interface VerificationResult {
  step: string;
  status: 'PASS' | 'FAIL';
  details: string;
}

const results: VerificationResult[] = [];

async function verifyFile(path: string, description: string) {
  const fs = require('fs');
  const exists = fs.existsSync(path);
  return {
    step: description,
    status: exists ? 'PASS' : 'FAIL',
    details: exists ? 'Fichier présent' : 'Fichier manquant'
  };
}

async function verifyEndpoint(url: string, description: string) {
  try {
    const response = await fetch(`${BASE_URL}${url}`);
    const status = response.status;
    const text = await response.text();

    if (status === 200) {
      return {
        step: description,
        status: 'PASS',
        details: `HTTP 200 OK`
      };
    } else {
      return {
        step: description,
        status: 'FAIL',
        details: `HTTP ${status}`
      };
    }
  } catch (error) {
    return {
      step: description,
      status: 'FAIL',
      details: `Erreur: ${error}`
    };
  }
}

async function verifyAPI(url: string, description: string) {
  try {
    const response = await fetch(`${BASE_URL}${url}`);
    const status = response.status;
    const text = await response.text();

    if (status === 200 && text.startsWith('{')) {
      return {
        step: description,
        status: 'PASS',
        details: `HTTP 200 OK (JSON valide)`
      };
    } else {
      return {
        step: description,
        status: 'FAIL',
        details: `HTTP ${status}`
      };
    }
  } catch (error) {
    return {
      step: description,
      status: 'FAIL',
      details: `Erreur: ${error}`
    };
  }
}

async function runVerification() {
  console.log('🔍 VÉRIFICATION FINALE DE DÉPLOIEMENT - AFWABENCH');
  console.log('='.repeat(70));
  console.log('');

  // Vérification des fichiers
  console.log('📁 ÉTAPE 1: Vérification des fichiers');
  console.log('-'.repeat(70));

  results.push(await verifyFile('node_modules', 'Dépendances installées'));
  results.push(await verifyFile('package.json', 'Fichier package.json'));
  results.push(await verifyFile('node_modules/.prisma/client/index.js', 'Client Prisma généré'));
  results.push(await verifyFile('db/custom.db', 'Base de données'));

  console.log('');

  // Vérification des pages Frontend
  console.log('📱 ÉTAPE 2: Vérification des pages Frontend');
  console.log('-'.repeat(70));

  const frontendPages = [
    { url: '/', name: 'Page Accueil' },
    { url: '/catalogue', name: 'Page Catalogue' },
    { url: '/operateurs', name: 'Page Opérateurs' },
    { url: '/benchmark', name: 'Page Benchmark' },
    { url: '/inscription', name: 'Page Inscription' },
  ];

  for (const page of frontendPages) {
    results.push(await verifyEndpoint(page.url, page.name));
  }

  console.log('');

  // Vérification des pages Admin
  console.log('🛡️ ÉTAPE 3: Vérification des pages Admin');
  console.log('-'.repeat(70));

  const adminPages = [
    { url: '/admin', name: 'Dashboard Admin' },
    { url: '/admin/subscribers', name: 'Page Abonnés' },
    { url: '/admin/operators', name: 'Page Opérateurs' },
    { url: '/admin/kpi-families', name: 'Page Familles KPI' },
    { url: '/admin/kpi-values', name: 'Page Données KPI' },
    { url: '/admin/settings/home', name: 'Paramétrage Accueil' },
    { url: '/admin/settings/admins', name: 'Gestion Admins' },
  ];

  for (const page of adminPages) {
    results.push(await verifyEndpoint(page.url, page.name));
  }

  console.log('');

  // Vérification des API
  console.log('🔌 ÉTAPE 4: Vérification des API Endpoints');
  console.log('-'.repeat(70));

  const apiEndpoints = [
    { url: '/api/admin/subscribers', name: 'API Subscribers' },
    { url: '/api/admin/operators', name: 'API Operators' },
    { url: '/api/admin/kpi-families', name: 'API KPI Families' },
    { url: '/api/admin/kpis', name: 'API KPIs' },
    { url: '/api/admin/kpi-values', name: 'API KPI Values' },
    { url: '/api/admin/settings/admins', name: 'API Admins' },
  ];

  for (const api of apiEndpoints) {
    results.push(await verifyAPI(api.url, api.name));
  }

  console.log('');

  // Génération du rapport
  console.log('📊 RAPPORT DE VÉRIFICATION');
  console.log('='.repeat(70));

  const passed = results.filter(r => r.status === 'PASS').length;
  const total = results.length;
  const percentage = ((passed / total) * 100).toFixed(1);

  console.log('\n📈 STATISTIQUES');
  console.log('-'.repeat(70));
  console.log(`Total vérifications : ${total}`);
  console.log(`Réussites : ${passed} (${percentage}%)`);
  console.log(`Échecs : ${total - passed} (${(100 - parseFloat(percentage)).toFixed(1)}%)`);

  console.log('\n📋 DÉTAIL DES VÉRIFICATIONS');
  console.log('-'.repeat(70));

  for (const result of results) {
    const icon = result.status === 'PASS' ? '✅' : '❌';
    const step = result.step.padEnd(35);
    const status = result.status.padEnd(6);
    const details = result.details;
    console.log(`${icon} ${step} | ${status} | ${details}`);
  }

  console.log('');
  console.log('='.repeat(70));

  // Conclusion
  console.log('\n🎯 CONCLUSION');
  console.log('='.repeat(70));

  if (passed === total) {
    console.log('\n✅ TOUS LES TESTS SONT PASSÉS');
    console.log('\n🎉 AFWABENCH EST PRÊTE À ÊTRE DÉPLOYÉE !');
    console.log('\n📚 DOCUMENTATION DISPONIBLE :');
    console.log('  - QUICKSTART.md : Guide de démarrage rapide');
    console.log('  - DEPLOYMENT_GUIDE.md : Guide complet de déploiement');
    console.log('  - deploy-helper.ts : Script d\'aide interactif');
    console.log('\n🚀 PROCHAINES ÉTAPES :');
    console.log('  1. Consulter QUICKSTART.md pour les instructions');
    console.log('  2. Suivre le guide de déploiement si nécessaire');
    console.log('  3. Déployer sur VPS ou plateforme cloud');
    process.exit(0);
  } else {
    console.log('\n⚠️ CERTAINS TESTS ON ÉCHOUÉ');
    console.log('\n❌ AFWABENCH N\'EST PAS PRÊTE');
    console.log('\n📋 ACTIONS REQUISES :');
    const failed = results.filter(r => r.status === 'FAIL');
    for (const fail of failed) {
      console.log(`  - ${fail.step} : ${fail.details}`);
    }
    console.log('\n📚 CONSULTER LE GUIDE DE DÉPANNAGE :');
    console.log('  - DEPLOYMENT_GUIDE.md : Section Dépannage');
    console.log('  - QUICKSTART.md : Section Problèmes Courants');
    process.exit(1);
  }
}

runVerification().catch(error => {
  console.error('\n❌ ERREUR FATALE :', error);
  process.exit(1);
});
