#!/usr/bin/env bun
/**
 * Script de Test UAT Automatisé - AfwaBench
 * Objectif: Tester les fonctionnalités principales de la plateforme
 */

const BASE_URL = 'http://localhost:3000';

interface TestResult {
  id: string;
  name: string;
  priority: string;
  passed: boolean;
  duration: number;
  notes: string;
}

const results: TestResult[] = [];

async function testPage(url: string, testName: string, expectedContent: string[]): Promise<TestResult> {
  const start = Date.now();
  let notes = '';
  let passed = false;

  try {
    const response = await fetch(`${BASE_URL}${url}`);
    const status = response.status;

    if (status === 200) {
      const html = await response.text();
      const contentChecks = expectedContent.map(content => {
        const found = html.includes(content);
        if (!found) {
          notes += `[❌] "${content}" non trouvé\n`;
        }
        return found;
      });

      const allFound = contentChecks.every(Boolean);

      if (allFound) {
        notes = `[✅] Page chargée correctement\n`;
        notes += `[✅] Tous les éléments attendus présents\n`;
        passed = true;
      } else {
        notes = `[✅] Page chargée (HTTP ${status})\n` + notes;
        passed = false;
      }
    } else {
      notes = `[❌] Erreur HTTP: ${status}\n`;
      passed = false;
    }
  } catch (error) {
    notes = `[❌] Erreur: ${error}\n`;
    passed = false;
  }

  const duration = Date.now() - start;
  return {
    id: url,
    name: testName,
    priority: 'Critique',
    passed,
    duration,
    notes,
  };
}

async function runTests() {
  console.log('🧪 DÉBUT DES TESTS UAT - AFWABENCH');
  console.log('=' .repeat(70));
  console.log('');

  // === TESTS FRONTEND ===
  console.log('📱 TESTS FRONTEND');
  console.log('-'.repeat(70));

  // Test 1: Page Accueil
  console.log('\nTest UAT-FE-001: Navigation et Page Accueil');
  results.push(await testPage(
    '/',
    'Navigation et Page Accueil',
    ['AfwaBench', 'Indicateurs', 'Benchmarking', 'S\'inscrire']
  ));

  // Test 2: Page Catalogue
  console.log('\nTest UAT-FE-002: Page Catalogue des Indicateurs');
  results.push(await testPage(
    '/catalogue',
    'Page Catalogue des Indicateurs',
    ['Catalogue des indicateurs', 'Famille', 'Périodicité', 'Mesure']
  ));

  // Test 3: Page Opérateurs
  console.log('\nTest UAT-FE-003: Page Opérateurs');
  results.push(await testPage(
    '/operateurs',
    'Page Opérateurs',
    ['Opérateurs', 'SODECI', 'ONEE', 'SDE']
  ));

  // Test 4: Page Benchmark
  console.log('\nTest UAT-FE-005: Page Benchmark');
  results.push(await testPage(
    '/benchmark',
    'Page Benchmark',
    ['BENCHMARK', 'Famille', 'Indicateur', 'Opérateurs', 'Actualiser']
  ));

  // Test 5: Page Inscription
  console.log('\nTest UAT-FE-006: Page Inscription');
  results.push(await testPage(
    '/inscription',
    'Page Inscription',
    ['Devenir membre', 'Informations personnelles', 'Choix du plan', 'Bronze', 'Silver', 'Gold']
  ));

  // === TESTS ADMIN ===
  console.log('\n\n🛡️  TESTS ADMINISTRATION');
  console.log('-'.repeat(70));

  // Test 6: Dashboard Admin
  console.log('\nTest UAT-AD-001: Login Admin et Dashboard');
  results.push(await testPage(
    '/admin',
    'Login Admin et Dashboard',
    ['Tableau de bord', 'Activités récentes', 'Tâches à venir']
  ));

  // Test 7: Gestion Abonnés
  console.log('\nTest UAT-AD-002: Gestion des Abonnés');
  results.push(await testPage(
    '/admin/subscribers',
    'Gestion des Abonnés',
    ['Abonnés', 'Total', 'Actifs', 'En attente', 'Suspendus']
  ));

  // Test 8: Gestion Opérateurs
  console.log('\nTest UAT-AD-003: Gestion des Opérateurs');
  results.push(await testPage(
    '/admin/operators',
    'Gestion des Opérateurs',
    ['Opérateurs', 'Ajouter un opérateur', 'Membre', 'Actif']
  ));

  // Test 9: Gestion Catégories
  console.log('\nTest UAT-AD-003b: Gestion des Catégories');
  results.push(await testPage(
    '/admin/operator-categories',
    'Gestion des Catégories',
    ['Catégories', 'Ajouter une catégorie', 'Société de distribution']
  ));

  // Test 10: Gestion Familles KPI
  console.log('\nTest UAT-AD-003c: Gestion des Familles KPI');
  results.push(await testPage(
    '/admin/kpi-families',
    'Gestion des Familles KPI',
    ['Familles', 'Ajouter une famille', 'Performance']
  ));

  // Test 11: Gestion Données KPI
  console.log('\nTest UAT-AD-004: Gestion des Données KPI');
  results.push(await testPage(
    '/admin/kpi-values',
    'Gestion des Données KPI',
    ['Données', 'Attente de validation', 'Données validées', 'Données à renseigner']
  ));

  // Test 12: Paramétrage Accueil
  console.log('\nTest UAT-AD-005: Paramétrage Page Accueil');
  results.push(await testPage(
    '/admin/settings/home',
    'Paramétrage Page Accueil',
    ['Liste des slides', 'Première section', 'Seconde section']
  ));

  // Test 13: Paramétrage Formules
  console.log('\nTest UAT-AD-005b: Paramétrage Formules');
  results.push(await testPage(
    '/admin/settings/formulas',
    'Paramétrage Formules',
    ['Formules', 'Bronze', 'Silver', 'Gold']
  ));

  // Test 14: Paramétrage Localisations
  console.log('\nTest UAT-AD-005c: Paramétrage Localisations');
  results.push(await testPage(
    '/admin/settings/locations',
    'Paramétrage Localisations',
    ['Localisations', 'Continents', 'Pays', 'Régions']
  ));

  // Test 15: Paramétrage Admins
  console.log('\nTest UAT-AD-006: Gestion des Administrateurs');
  results.push(await testPage(
    '/admin/settings/admins',
    'Gestion des Administrateurs',
    ['Administrateurs', 'Super Admin', 'Admin', 'Éditeur']
  ));

  // === TESTS API ===
  console.log('\n\n🔌 TESTS API');
  console.log('-'.repeat(70));

  const apiTests = [
    { name: 'API Subscribers', url: '/api/admin/subscribers' },
    { name: 'API Operators', url: '/api/admin/operators' },
    { name: 'API Operator Categories', url: '/api/admin/operator-categories' },
    { name: 'API KPI Families', url: '/api/admin/kpi-families' },
    { name: 'API KPIs', url: '/api/admin/kpis' },
    { name: 'API KPI Values', url: '/api/admin/kpi-values' },
    { name: 'API Slides', url: '/api/admin/settings/slides' },
    { name: 'API Formulas', url: '/api/admin/settings/formulas' },
    { name: 'API Locations', url: '/api/admin/settings/locations' },
    { name: 'API Admins', url: '/api/admin/settings/admins' },
  ];

  for (const apiTest of apiTests) {
    console.log(`\nTest API: ${apiTest.name}`);
    const start = Date.now();
    let notes = '';
    let passed = false;

    try {
      const response = await fetch(`${BASE_URL}${apiTest.url}`);
      const status = response.status;

      if (status === 200) {
        const data = await response.json();
        notes = `[✅] API répond correctement\n`;
        notes += `[✅] Status HTTP: 200\n`;
        notes += `[✅] Données JSON valides\n`;
        passed = true;
      } else {
        notes = `[❌] Erreur HTTP: ${status}\n`;
        passed = false;
      }
    } catch (error) {
      notes = `[❌] Erreur: ${error}\n`;
      passed = false;
    }

    const duration = Date.now() - start;
    results.push({
      id: apiTest.url,
      name: apiTest.name,
      priority: 'Critique',
      passed,
      duration,
      notes,
    });
  }

  // === GÉNÉRATION DU RAPPORT ===
  console.log('\n\n' + '='.repeat(70));
  console.log('📊 RAPPORT DE TEST UAT');
  console.log('='.repeat(70));

  const passedTests = results.filter(r => r.passed).length;
  const totalTests = results.length;
  const passRate = ((passedTests / totalTests) * 100).toFixed(1);

  console.log('\n📈 STATISTIQUES');
  console.log('-'.repeat(70));
  console.log(`Total Scénarios: ${totalTests}`);
  console.log(`Réussites: ${passedTests} (${passRate}%)`);
  console.log(`Échecs: ${totalTests - passedTests} (${(100 - parseFloat(passRate)).toFixed(1)}%)`);

  console.log('\n📋 RÉSULTATS DÉTAILLÉS');
  console.log('-'.repeat(70));
  console.log('\n| ID                        | Nom                              | Résultat | Temps |');
  console.log('|---------------------------|----------------------------------|----------|--------|');

  for (const result of results) {
    const statusIcon = result.passed ? '✅ PASS' : '❌ FAIL';
    const duration = result.duration + 'ms';
    const name = result.name.substring(0, 32).padEnd(32);
    const id = result.id.substring(0, 25).padEnd(25);
    console.log(`| ${id} | ${name} | ${statusIcon} | ${duration.padStart(6)} |`);
  }

  console.log('\n\n📝 NOTES DÉTAILLÉES');
  console.log('-'.repeat(70));

  for (const result of results) {
    if (!result.passed) {
      console.log(`\n❌ ${result.name}:`);
      console.log(result.notes);
    }
  }

  console.log('\n' + '='.repeat(70));
  console.log('✅ TESTS UAT TERMINÉS');
  console.log('='.repeat(70));

  // Génération du fichier de rapport
  const reportContent = `
# RAPPORT UAT - AFWABENCH

**Date:** ${new Date().toLocaleString('fr-FR')}
**Plateforme:** AfwaBench - AAEA Benchmarking Platform
**Version:** 1.0.0

---

## RÉSUMÉ

| Métrique | Valeur |
|----------|--------|
| Total Scénarios | ${totalTests} |
| Réussites | ${passedTests} (${passRate}%) |
| Échecs | ${totalTests - passedTests} (${(100 - parseFloat(passRate)).toFixed(1)}%) |

---

## RÉSULTATS DÉTAILLÉS

${results.map(r => {
  const status = r.passed ? '✅ PASS' : '❌ FAIL';
  return `
### ${r.name}

| Critère | Valeur |
|----------|--------|
| ID | ${r.id} |
| Priorité | ${r.priority} |
| Résultat | ${status} |
| Durée | ${r.duration}ms |

**Notes:**
\`\`\`
${r.notes}
\`\`\`
`;
}).join('')}

---

## CONCLUSION

${passedTests === totalTests
  ? '✅ TOUS LES TESTS SONT PASSÉS. La plateforme est prête pour la production.'
  : `⚠️ ${totalTests - passedTests} test(s) en échec. Corrections nécessaires avant le déploiement.`}
`;

  const reportPath = '/home/z/my-project/UAT_REPORT.md';
  await Bun.write(reportPath, reportContent);
  console.log(`\n📄 Rapport généré: ${reportPath}`);

  process.exit(passedTests === totalTests ? 0 : 1);
}

runTests().catch(error => {
  console.error('Erreur fatale:', error);
  process.exit(1);
});
