import { PrismaClient } from '@prisma/client';
import * as crypto from 'crypto';

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex');
}

async function main() {
  console.log('🌱 Début du seeding de la base de données...');

  // 1. Créer des Continents
  const africa = await prisma.continent.upsert({
    where: { id: 1 },
    update: {},
    create: {
      nameFr: 'Afrique',
      nameEn: 'Africa',
    },
  });

  console.log('✓ Continents créés');

  // 2. Créer des Pays
  const coteDIvoire = await prisma.country.upsert({
    where: { id: 1 },
    update: {},
    create: {
      nameFr: "Côte d'Ivoire",
      nameEn: "Ivory Coast",
      continentId: africa.id,
    },
  });

  const maroc = await prisma.country.upsert({
    where: { id: 2 },
    update: {},
    create: {
      nameFr: 'Maroc',
      nameEn: 'Morocco',
      continentId: africa.id,
    },
  });

  const senegal = await prisma.country.upsert({
    where: { id: 3 },
    update: {},
    create: {
      nameFr: 'Sénégal',
      nameEn: 'Senegal',
      continentId: africa.id,
    },
  });

  const tunisie = await prisma.country.upsert({
    where: { id: 4 },
    update: {},
    create: {
      nameFr: 'Tunisie',
      nameEn: 'Tunisia',
      continentId: africa.id,
    },
  });

  const ghana = await prisma.country.upsert({
    where: { id: 5 },
    update: {},
    create: {
      nameFr: 'Ghana',
      nameEn: 'Ghana',
      continentId: africa.id,
    },
  });

  const ouganda = await prisma.country.upsert({
    where: { id: 6 },
    update: {},
    create: {
      nameFr: 'Ouganda',
      nameEn: 'Uganda',
      continentId: africa.id,
    },
  });

  console.log('✓ Pays créés');

  // 3. Créer des Régions
  const regions = [
    { name: 'Abidjan', countryId: coteDIvoire.id },
    { name: 'Yamoussoukro', countryId: coteDIvoire.id },
    { name: 'Casablanca', countryId: maroc.id },
    { name: 'Rabat', countryId: maroc.id },
    { name: 'Dakar', countryId: senegal.id },
    { name: 'Tunis', countryId: tunisie.id },
  ];

  for (const region of regions) {
    await prisma.region.upsert({
      where: { id: 0 },
      update: {},
      create: region,
    });
  }

  console.log('✓ Régions créées');

  // 4. Créer des Catégories d'Opérateurs
  const societeEau = await prisma.operatorCategory.upsert({
    where: { id: 1 },
    update: {},
    create: {
      nameFr: 'Société de distribution d\'eau',
      nameEn: 'Water Distribution Company',
    },
  });

  const societeAssainissement = await prisma.operatorCategory.upsert({
    where: { id: 2 },
    update: {},
    create: {
      nameFr: 'Société d\'assainissement',
      nameEn: 'Sanitation Company',
    },
  });

  const societeEauAssainissement = await prisma.operatorCategory.upsert({
    where: { id: 3 },
    update: {},
    create: {
      nameFr: 'Société eau et assainissement',
      nameEn: 'Water and Sanitation Company',
    },
  });

  console.log('✓ Catégories d\'opérateurs créées');

  // 5. Créer des Opérateurs
  const sodeci = await prisma.operator.upsert({
    where: { code: 'SODECI' },
    update: {},
    create: {
      code: 'SODECI',
      name: 'Société de Distribution d\'Eau de Côte d\'Ivoire',
      email: 'contact@sodeci.ci',
      phone: '+225 27 20 21 00 00',
      website: 'https://www.sodeci.ci',
      address: 'Boulevard de la République, Abidjan',
      categoryId: societeEau.id,
      isMember: true,
      status: 'ACTIVE',
      creationDate: '1973-01-01',
      capital: 'XOF 30 milliards',
      personnel: 2500,
      orgType: 'SA',
      country: 'Côte d\'Ivoire',
      region: 'Abidjan',
      city: 'Abidjan',
      revenue: 150000000,
      employees: 2500,
      menEmployees: 1800,
      womenEmployees: 700,
      categoryType: 'Public',
    },
  });

  const onee = await prisma.operator.upsert({
    where: { code: 'ONEE' },
    update: {},
    create: {
      code: 'ONEE',
      name: 'Office National de l\'Electricité et de l\'Eau potable',
      email: 'contact@onee.ma',
      phone: '+212 5 22 77 80 00',
      website: 'https://www.onee.ma',
      address: 'Avenue Hassan II, Rabat',
      categoryId: societeEauAssainissement.id,
      isMember: true,
      status: 'ACTIVE',
      creationDate: '1963-01-01',
      capital: 'MAD 20 milliards',
      personnel: 12000,
      orgType: 'Public',
      country: 'Maroc',
      region: 'Rabat',
      city: 'Rabat',
      revenue: 450000000,
      employees: 12000,
      menEmployees: 9000,
      womenEmployees: 3000,
      categoryType: 'Public',
    },
  });

  const onep = await prisma.operator.upsert({
    where: { code: 'ONEP' },
    update: {},
    create: {
      code: 'ONEP',
      name: 'Office National de l\'Eau Potable',
      email: 'contact@onep.ma',
      phone: '+212 5 22 36 68 00',
      website: 'https://www.onep.ma',
      address: 'Avenue Hassan II, Rabat',
      categoryId: societeEau.id,
      isMember: true,
      status: 'ACTIVE',
      creationDate: '1972-01-01',
      capital: 'MAD 5 milliards',
      personnel: 3500,
      orgType: 'Public',
      country: 'Maroc',
      region: 'Casablanca',
      city: 'Casablanca',
      revenue: 180000000,
      employees: 3500,
      menEmployees: 2600,
      womenEmployees: 900,
      categoryType: 'Public',
    },
  });

  const sde = await prisma.operator.upsert({
    where: { code: 'SDE' },
    update: {},
    create: {
      code: 'SDE',
      name: 'Sénégalaise des Eaux',
      email: 'contact@sde.sn',
      phone: '+221 33 821 39 39',
      website: 'https://www.sde.sn',
      address: 'Route de l\'Aéroport, Dakar',
      categoryId: societeEau.id,
      isMember: true,
      status: 'ACTIVE',
      creationDate: '1995-01-01',
      capital: 'XOF 10 milliards',
      personnel: 1200,
      orgType: 'SA',
      country: 'Sénégal',
      region: 'Dakar',
      city: 'Dakar',
      revenue: 95000000,
      employees: 1200,
      menEmployees: 850,
      womenEmployees: 350,
      categoryType: 'Privé',
    },
  });

  const onas = await prisma.operator.upsert({
    where: { code: 'ONAS' },
    update: {},
    create: {
      code: 'ONAS',
      name: 'Office National de l\'Assainissement',
      email: 'contact@onas.tn',
      phone: '+216 71 800 000',
      website: 'https://www.onas.nat.tn',
      address: 'Rue du Lac, Tunis',
      categoryId: societeAssainissement.id,
      isMember: true,
      status: 'ACTIVE',
      creationDate: '1974-01-01',
      capital: 'TND 50 millions',
      personnel: 1800,
      orgType: 'Public',
      country: 'Tunisie',
      region: 'Tunis',
      city: 'Tunis',
      revenue: 75000000,
      employees: 1800,
      menEmployees: 1300,
      womenEmployees: 500,
      categoryType: 'Public',
    },
  });

  const gwcl = await prisma.operator.upsert({
    where: { code: 'GWCL' },
    update: {},
    create: {
      code: 'GWCL',
      name: 'Ghana Water Company Limited',
      email: 'info@gwcl.com.gh',
      phone: '+233 302 774 514',
      website: 'https://www.gwcl.com.gh',
      address: 'Barnes Road, Accra',
      categoryId: societeEau.id,
      isMember: true,
      status: 'ACTIVE',
      creationDate: '1999-01-01',
      capital: 'GHS 500 millions',
      personnel: 4500,
      orgType: 'Public',
      country: 'Ghana',
      city: 'Accra',
      revenue: 120000000,
      employees: 4500,
      menEmployees: 3200,
      womenEmployees: 1300,
      categoryType: 'Public',
    },
  });

  const nwsc = await prisma.operator.upsert({
    where: { code: 'NWSC' },
    update: {},
    create: {
      code: 'NWSC',
      name: 'National Water and Sewerage Corporation',
      email: 'info@nwsc.co.ug',
      phone: '+256 414 341 555',
      website: 'https://www.nwsc.co.ug',
      address: 'Plot 39 Jinja Road, Kampala',
      categoryId: societeEauAssainissement.id,
      isMember: true,
      status: 'ACTIVE',
      creationDate: '1972-01-01',
      capital: 'UGX 200 milliards',
      personnel: 3800,
      orgType: 'Public',
      country: 'Ouganda',
      city: 'Kampala',
      revenue: 85000000,
      employees: 3800,
      menEmployees: 2600,
      womenEmployees: 1200,
      categoryType: 'Public',
    },
  });

  console.log('✓ Opérateurs créés');

  // 6. Créer des Familles KPI
  const performanceFinanciere = await prisma.kPIFamily.upsert({
    where: { id: 1 },
    update: {},
    create: {
      nameFr: 'Performance Financière',
      nameEn: 'Financial Performance',
      descriptionFr: 'Indicateurs de performance financière des opérateurs',
      descriptionEn: 'Financial performance indicators of operators',
      icon: 'trending-up',
      order: 1,
    },
  });

  const performanceOperationnelle = await prisma.kPIFamily.upsert({
    where: { id: 2 },
    update: {},
    create: {
      nameFr: 'Performance Opérationnelle',
      nameEn: 'Operational Performance',
      descriptionFr: 'Indicateurs de performance opérationnelle',
      descriptionEn: 'Operational performance indicators',
      icon: 'activity',
      order: 2,
    },
  });

  const performanceClient = await prisma.kPIFamily.upsert({
    where: { id: 3 },
    update: {},
    create: {
      nameFr: 'Performance Client',
      nameEn: 'Customer Performance',
      descriptionFr: 'Indicateurs de satisfaction et qualité de service',
      descriptionEn: 'Customer satisfaction and service quality indicators',
      icon: 'users',
      order: 3,
    },
  });

  const performanceEnvironnementale = await prisma.kPIFamily.upsert({
    where: { id: 4 },
    update: {},
    create: {
      nameFr: 'Performance Environnementale',
      nameEn: 'Environmental Performance',
      descriptionFr: 'Indicateurs d\'impact environnemental',
      descriptionEn: 'Environmental impact indicators',
      icon: 'leaf',
      order: 4,
    },
  });

  const performanceSocial = await prisma.kPIFamily.upsert({
    where: { id: 5 },
    update: {},
    create: {
      nameFr: 'Performance Sociale',
      nameEn: 'Social Performance',
      descriptionFr: 'Indicateurs de performance sociale et emploi',
      descriptionEn: 'Social performance and employment indicators',
      icon: 'briefcase',
      order: 5,
    },
  });

  console.log('✓ Familles KPI créées');

  // 7. Créer des KPIs
  const tauxRecouvrement = await prisma.kPI.upsert({
    where: { code: 'REC' },
    update: {},
    create: {
      code: 'REC',
      nameFr: 'Taux de recouvrement',
      nameEn: 'Collection Rate',
      descriptionFr: 'Pourcentage des factures recouvrées sur la période',
      descriptionEn: 'Percentage of invoices collected over period',
      calculationFr: 'Montant recouvré / Montant facturé × 100',
      calculationEn: 'Amount collected / Amount billed × 100',
      measure: '%',
      periodicity: 'Mensuelle',
      type: 'CALCULATED',
      status: 'ACTIVE',
      access: 'PUBLIC',
      familyId: performanceFinanciere.id,
    },
  });

  const continuiteService = await prisma.kPI.upsert({
    where: { code: 'COS' },
    update: {},
    create: {
      code: 'COS',
      nameFr: 'Continuité du service',
      nameEn: 'Service Continuity',
      descriptionFr: 'Pourcentage de temps où l\'eau est disponible',
      descriptionEn: 'Percentage of time when water is available',
      calculationFr: 'Heures avec service / Heures totales × 100',
      calculationEn: 'Hours with service / Total hours × 100',
      measure: 'h/j',
      periodicity: 'Mensuelle',
      type: 'DIRECT',
      status: 'ACTIVE',
      access: 'PUBLIC',
      familyId: performanceOperationnelle.id,
    },
  });

  const tauxPlaintes = await prisma.kPI.upsert({
    where: { code: 'TPL' },
    update: {},
    create: {
      code: 'TPL',
      nameFr: 'Taux de plaintes',
      nameEn: 'Complaint Rate',
      descriptionFr: 'Nombre de plaintes pour 1000 abonnés',
      descriptionEn: 'Number of complaints per 1000 subscribers',
      calculationFr: 'Plaintes × 1000 / Nombre d\'abonnés',
      calculationEn: 'Complaints × 1000 / Number of subscribers',
      measure: 'plaintes/1000',
      periodicity: 'Mensuelle',
      type: 'CALCULATED',
      status: 'ACTIVE',
      access: 'MEMBER',
      familyId: performanceClient.id,
    },
  });

  const tauxCouverture = await prisma.kPI.upsert({
    where: { code: 'TCO' },
    update: {},
    create: {
      code: 'TCO',
      nameFr: 'Taux de couverture',
      nameEn: 'Coverage Rate',
      descriptionFr: 'Pourcentage de la population desservie en eau potable',
      descriptionEn: 'Percentage of population with access to safe water',
      calculationFr: 'Population desservie / Population totale × 100',
      calculationEn: 'Served population / Total population × 100',
      measure: '%',
      periodicity: 'Annuelle',
      type: 'CALCULATED',
      status: 'ACTIVE',
      access: 'PUBLIC',
      familyId: performanceOperationnelle.id,
    },
  });

  const productivite = await prisma.kPI.upsert({
    where: { code: 'PRO' },
    update: {},
    create: {
      code: 'PRO',
      nameFr: 'Productivité',
      nameEn: 'Productivity',
      descriptionFr: 'Volume d\'eau produit par employé',
      descriptionEn: 'Water volume produced per employee',
      calculationFr: 'Volume produit / Nombre d\'employés',
      calculationEn: 'Volume produced / Number of employees',
      measure: 'm³/employé',
      periodicity: 'Mensuelle',
      type: 'CALCULATED',
      status: 'ACTIVE',
      access: 'MEMBER',
      familyId: performanceOperationnelle.id,
    },
  });

  const reseauFuite = await prisma.kPI.upsert({
    where: { code: 'FUI' },
    update: {},
    create: {
      code: 'FUI',
      nameFr: 'Pertes en réseau',
      nameEn: 'Network Losses',
      descriptionFr: 'Pourcentage d\'eau perdue dans le réseau de distribution',
      descriptionEn: 'Percentage of water lost in distribution network',
      calculationFr: 'Volume perdu / Volume produit × 100',
      calculationEn: 'Volume lost / Volume produced × 100',
      measure: '%',
      periodicity: 'Mensuelle',
      type: 'CALCULATED',
      status: 'ACTIVE',
      access: 'PUBLIC',
      familyId: performanceOperationnelle.id,
    },
  });

  const tauxTraitement = await prisma.kPI.upsert({
    where: { code: 'TRT' },
    update: {},
    create: {
      code: 'TRT',
      nameFr: 'Taux de traitement',
      nameEn: 'Treatment Rate',
      descriptionFr: 'Pourcentage des eaux usées traitées',
      descriptionEn: 'Percentage of wastewater treated',
      calculationFr: 'Volume traité / Volume total × 100',
      calculationEn: 'Volume treated / Total volume × 100',
      measure: '%',
      periodicity: 'Mensuelle',
      type: 'CALCULATED',
      status: 'ACTIVE',
      access: 'MEMBER',
      familyId: performanceEnvironnementale.id,
    },
  });

  const delaiReponse = await prisma.kPI.upsert({
    where: { code: 'REP' },
    update: {},
    create: {
      code: 'REP',
      nameFr: 'Délai de réponse aux demandes',
      nameEn: 'Response Time',
      descriptionFr: 'Délai moyen de réponse aux demandes clients',
      descriptionEn: 'Average response time to customer requests',
      calculationFr: 'Somme des délais / Nombre de demandes',
      calculationEn: 'Sum of response times / Number of requests',
      measure: 'jours',
      periodicity: 'Mensuelle',
      type: 'DIRECT',
      status: 'ACTIVE',
      access: 'MEMBER',
      familyId: performanceClient.id,
    },
  });

  console.log('✓ KPIs créés');

  // 8. Créer des Formules d'abonnement
  const formulas = [
    {
      id: 1,
      nameFr: 'Formule Bronze',
      nameEn: 'Bronze Plan',
      descriptionFr: '<ul><li>Accès aux indicateurs publics</li><li>Rapports mensuels</li><li>Support email</li></ul>',
      descriptionEn: '<ul><li>Access to public indicators</li><li>Monthly reports</li><li>Email support</li></ul>',
      price: 50,
      featuresFr: 'Indicateurs publics, Rapports mensuels, Support email',
      featuresEn: 'Public indicators, Monthly reports, Email support',
      visible: true,
      order: 1,
    },
    {
      id: 2,
      nameFr: 'Formule Silver',
      nameEn: 'Silver Plan',
      descriptionFr: '<ul><li>Tout le plan Bronze</li><li>Accès aux indicateurs membres</li><li>Rapports détaillés</li><li>Support prioritaire</li></ul>',
      descriptionEn: '<ul><li>All Bronze features</li><li>Access to member indicators</li><li>Detailed reports</li><li>Priority support</li></ul>',
      price: 75,
      featuresFr: 'Tout Bronze + Indicateurs membres, Rapports détaillés, Support prioritaire',
      featuresEn: 'All Bronze + Member indicators, Detailed reports, Priority support',
      visible: true,
      order: 2,
    },
    {
      id: 3,
      nameFr: 'Formule Gold',
      nameEn: 'Gold Plan',
      descriptionFr: '<ul><li>Tout le plan Silver</li><li>Accès benchmarking avancé</li><li>Analyses personnalisées</li><li>Support dédié 24/7</li></ul>',
      descriptionEn: '<ul><li>All Silver features</li><li>Advanced benchmarking</li><li>Custom analysis</li><li>24/7 dedicated support</li></ul>',
      price: 100,
      featuresFr: 'Tout Silver + Benchmarking avancé, Analyses personnalisées, Support 24/7',
      featuresEn: 'All Silver + Advanced benchmarking, Custom analysis, 24/7 support',
      visible: true,
      order: 3,
    },
  ];

  for (const formula of formulas) {
    await prisma.subscriptionFormula.upsert({
      where: { id: formula.id },
      update: {},
      create: formula,
    });
  }

  console.log('✓ Formules d\'abonnement créées');

  // 9. Créer des Slides pour la page d'accueil
  const slides = [
    {
      id: 1,
      image: '/images/slide1.jpg',
      titleFr: 'Bienvenue sur AfwaBench',
      titleEn: 'Welcome to AfwaBench',
      descriptionFr: 'La première plateforme de benchmarking pour les opérateurs d\'eau et d\'assainissement en Afrique',
      descriptionEn: 'The first benchmarking platform for water and sanitation operators in Africa',
      active: true,
      order: 1,
    },
    {
      id: 2,
      image: '/images/slide2.jpg',
      titleFr: 'Analysez vos performances',
      titleEn: 'Analyze Your Performance',
      descriptionFr: 'Comparez vos indicateurs avec ceux des autres opérateurs et améliorez vos résultats',
      descriptionEn: 'Compare your indicators with other operators and improve your results',
      active: true,
      order: 2,
    },
    {
      id: 3,
      image: '/images/slide3.jpg',
      titleFr: 'Rejoignez le réseau AAEA',
      titleEn: 'Join AAEA Network',
      descriptionFr: 'Accédez à des données exclusives et participez à l\'amélioration du secteur',
      descriptionEn: 'Access exclusive data and contribute to sector improvement',
      active: true,
      order: 3,
    },
  ];

  for (const slide of slides) {
    await prisma.homeSlide.upsert({
      where: { id: slide.id },
      update: {},
      create: slide,
    });
  }

  console.log('✓ Slides créés');

  // 10. Créer des Sections pour la page d'accueil
  const sections = [
    {
      section: 'first',
      type: 'CARD',
      titleFr: 'Analyse en temps réel',
      titleEn: 'Real-time Analysis',
      descriptionFr: 'Visualisez vos données en temps réel et identifiez rapidement les tendances.',
      descriptionEn: 'Visualize your data in real-time and quickly identify trends.',
      active: true,
      order: 1,
    },
    {
      section: 'first',
      type: 'CARD',
      titleFr: 'Indicateurs de performance',
      titleEn: 'Performance Indicators',
      descriptionFr: 'Accédez à plus de 50 indicateurs clés de performance validés par des experts.',
      descriptionEn: 'Access over 50 key performance indicators validated by experts.',
      active: true,
      order: 2,
    },
    {
      section: 'first',
      type: 'CARD',
      titleFr: 'Benchmarking intelligent',
      titleEn: 'Smart Benchmarking',
      descriptionFr: 'Comparez-vous avec les meilleurs opérateurs d\'Afrique et progressez.',
      descriptionEn: 'Compare yourself with Africa\'s best operators and progress.',
      active: true,
      order: 3,
    },
    {
      section: 'second',
      type: 'VIDEO',
      titleFr: 'Découvrez le benchmarking AfwaBench',
      titleEn: 'Discover AfwaBench Benchmarking',
      descriptionFr: 'Apprenez comment utiliser la plateforme et optimiser vos performances.',
      descriptionEn: 'Learn how to use platform and optimize your performance.',
      link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      active: true,
      order: 1,
    },
  ];

  for (const section of sections) {
    await prisma.homeSectionItem.upsert({
      where: { id: 0 },
      update: {},
      create: section,
    });
  }

  console.log('✓ Sections créées');

  // 11. Créer des Abonnés
  const subscribers = [
    {
      email: 'jean.kouassi@example.com',
      firstName: 'Jean',
      lastName: 'Kouassi',
      phone: '+225 07 00 00 00 00',
      password: hashPassword('Password123!'),
      gender: 'M',
      organization: 'Ministère de l\'Eau',
      position: 'Directeur Technique',
      organizationType: 'Gouvernement',
      continent: 'Afrique',
      country: 'Côte d\'Ivoire',
      nationality: 'Ivoirienne',
      age: '35-45',
      isAaeamember: true,
      memberType: 'Premium',
      memberCode: 'MBR001',
      website: 'https://www.eau.gouv.ci',
      address: 'Plateau, Abidjan',
      subscriptionId: 2,
      status: 'ACTIVE',
    },
    {
      email: 'fatima.benali@example.com',
      firstName: 'Fatima',
      lastName: 'Benali',
      phone: '+212 6 00 00 00 00',
      password: hashPassword('Password123!'),
      gender: 'F',
      organization: 'ONEE',
      position: 'Ingénieur Qualité',
      organizationType: 'Public',
      continent: 'Afrique',
      country: 'Maroc',
      nationality: 'Marocaine',
      age: '25-35',
      isAaeamember: true,
      memberType: 'Standard',
      memberCode: 'MBR002',
      address: 'Rabat, Maroc',
      subscriptionId: 1,
      status: 'ACTIVE',
    },
    {
      email: 'aminata.diop@example.com',
      firstName: 'Aminata',
      lastName: 'Diop',
      phone: '+221 77 00 00 00 00',
      password: hashPassword('Password123!'),
      gender: 'F',
      organization: 'SDE',
      position: 'Responsable Suivi',
      organizationType: 'Public',
      continent: 'Afrique',
      country: 'Sénégal',
      nationality: 'Sénégalaise',
      age: '35-45',
      isAaeamember: true,
      memberType: 'Premium',
      memberCode: 'MBR003',
      address: 'Dakar, Sénégal',
      subscriptionId: 3,
      status: 'ACTIVE',
    },
    {
      email: 'kwame.osei@example.com',
      firstName: 'Kwame',
      lastName: 'Osei',
      phone: '+233 24 00 00 00 00',
      password: hashPassword('Password123!'),
      gender: 'M',
      organization: 'GWCL',
      position: 'Analyste Performance',
      organizationType: 'Public',
      continent: 'Afrique',
      country: 'Ghana',
      nationality: 'Ghanéenne',
      age: '25-35',
      isAaeamember: true,
      memberType: 'Standard',
      memberCode: 'MBR004',
      address: 'Accra, Ghana',
      subscriptionId: 2,
      status: 'PENDING',
    },
    {
      email: 'sarah.mukasa@example.com',
      firstName: 'Sarah',
      lastName: 'Mukasa',
      phone: '+256 77 00 00 00 00',
      password: hashPassword('Password123!'),
      gender: 'F',
      organization: 'NWSC',
      position: 'Chef de Projet',
      organizationType: 'Public',
      continent: 'Afrique',
      country: 'Ouganda',
      nationality: 'Ougandaise',
      age: '45-55',
      isAaeamember: true,
      memberType: 'Premium',
      memberCode: 'MBR005',
      website: 'https://www.nwsc.co.ug',
      address: 'Kampala, Ouganda',
      subscriptionId: 3,
      status: 'ACTIVE',
    },
  ];

  for (const sub of subscribers) {
    await prisma.subscriber.upsert({
      where: { email: sub.email },
      update: {},
      create: sub,
    });
  }

  console.log('✓ Abonnés créés');

  // 12. Créer des Administrateurs
  const admins = [
    {
      email: 'admin@afwabench.org',
      firstName: 'Admin',
      lastName: 'Principal',
      password: hashPassword('Admin123!'),
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
      lastLoginAt: new Date(),
    },
    {
      email: 'marie.dupont@afwabench.org',
      firstName: 'Marie',
      lastName: 'Dupont',
      password: hashPassword('Admin123!'),
      role: 'ADMIN',
      status: 'ACTIVE',
    },
    {
      email: 'paul.martin@afwabench.org',
      firstName: 'Paul',
      lastName: 'Martin',
      password: hashPassword('Admin123!'),
      role: 'EDITOR',
      status: 'ACTIVE',
    },
    {
      email: 'sophie.bernard@afwabench.org',
      firstName: 'Sophie',
      lastName: 'Bernard',
      password: hashPassword('Admin123!'),
      role: 'ADMIN',
      status: 'PENDING',
    },
  ];

  for (const admin of admins) {
    await prisma.admin.upsert({
      where: { email: admin.email },
      update: {},
      create: admin,
    });
  }

  console.log('✓ Administrateurs créés');

  // 13. Créer des Valeurs KPI
  const now = new Date();
  const months = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];

  // Données validées pour SODECI
  for (let i = 0; i < 12; i++) {
    const period = `2024-${months[i]}`;
    await prisma.kPIValue.create({
      data: {
        operatorId: sodeci.id,
        kpiId: tauxRecouvrement.id,
        period,
        value: 85 + Math.random() * 10,
        target: 90,
        progression: Math.random() > 0.5 ? '+' + (Math.random() * 5).toFixed(1) + '%' : '-' + (Math.random() * 5).toFixed(1) + '%',
        status: 'VALIDATED',
        validatedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30 + i * 2),
      },
    });
    await prisma.kPIValue.create({
      data: {
        operatorId: sodeci.id,
        kpiId: continuiteService.id,
        period,
        value: 22 + Math.random() * 2,
        target: 24,
        progression: Math.random() > 0.5 ? '+' + (Math.random() * 2).toFixed(1) + '%' : '-' + (Math.random() * 2).toFixed(1) + '%',
        status: 'VALIDATED',
        validatedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30 + i * 2),
      },
    });
    await prisma.kPIValue.create({
      data: {
        operatorId: sodeci.id,
        kpiId: tauxCouverture.id,
        period,
        value: 75 + Math.random() * 15,
        target: 85,
        progression: Math.random() > 0.5 ? '+' + (Math.random() * 3).toFixed(1) + '%' : '-' + (Math.random() * 3).toFixed(1) + '%',
        status: 'VALIDATED',
        validatedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30 + i * 2),
      },
    });
  }

  // Données validées pour ONEE
  for (let i = 0; i < 12; i++) {
    const period = `2024-${months[i]}`;
    await prisma.kPIValue.create({
      data: {
        operatorId: onee.id,
        kpiId: tauxRecouvrement.id,
        period,
        value: 88 + Math.random() * 8,
        target: 92,
        progression: Math.random() > 0.5 ? '+' + (Math.random() * 4).toFixed(1) + '%' : '-' + (Math.random() * 4).toFixed(1) + '%',
        status: 'VALIDATED',
        validatedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30 + i * 2),
      },
    });
    await prisma.kPIValue.create({
      data: {
        operatorId: onee.id,
        kpiId: continuiteService.id,
        period,
        value: 23 + Math.random() * 1,
        target: 24,
        progression: Math.random() > 0.5 ? '+' + (Math.random() * 1.5).toFixed(1) + '%' : '-' + (Math.random() * 1.5).toFixed(1) + '%',
        status: 'VALIDATED',
        validatedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30 + i * 2),
      },
    });
    await prisma.kPIValue.create({
      data: {
        operatorId: onee.id,
        kpiId: tauxCouverture.id,
        period,
        value: 82 + Math.random() * 10,
        target: 88,
        progression: Math.random() > 0.5 ? '+' + (Math.random() * 3).toFixed(1) + '%' : '-' + (Math.random() * 3).toFixed(1) + '%',
        status: 'VALIDATED',
        validatedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30 + i * 2),
      },
    });
  }

  // Données validées pour SDE
  for (let i = 0; i < 12; i++) {
    const period = `2024-${months[i]}`;
    await prisma.kPIValue.create({
      data: {
        operatorId: sde.id,
        kpiId: tauxRecouvrement.id,
        period,
        value: 80 + Math.random() * 12,
        target: 88,
        progression: Math.random() > 0.5 ? '+' + (Math.random() * 5).toFixed(1) + '%' : '-' + (Math.random() * 5).toFixed(1) + '%',
        status: 'VALIDATED',
        validatedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30 + i * 2),
      },
    });
    await prisma.kPIValue.create({
      data: {
        operatorId: sde.id,
        kpiId: continuiteService.id,
        period,
        value: 21 + Math.random() * 2,
        target: 24,
        progression: Math.random() > 0.5 ? '+' + (Math.random() * 2.5).toFixed(1) + '%' : '-' + (Math.random() * 2.5).toFixed(1) + '%',
        status: 'VALIDATED',
        validatedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30 + i * 2),
      },
    });
    await prisma.kPIValue.create({
      data: {
        operatorId: sde.id,
        kpiId: tauxCouverture.id,
        period,
        value: 78 + Math.random() * 12,
        target: 85,
        progression: Math.random() > 0.5 ? '+' + (Math.random() * 3.5).toFixed(1) + '%' : '-' + (Math.random() * 3.5).toFixed(1) + '%',
        status: 'VALIDATED',
        validatedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30 + i * 2),
      },
    });
  }

  // Données en attente de validation (PENDING)
  await prisma.kPIValue.create({
    data: {
      operatorId: onep.id,
      kpiId: tauxRecouvrement.id,
      period: '2025-01',
      value: 87.5,
      target: 90,
      progression: '+2.3%',
      status: 'PENDING',
    },
  });
  await prisma.kPIValue.create({
    data: {
      operatorId: onep.id,
      kpiId: continuiteService.id,
      period: '2025-01',
      value: 22.8,
      target: 24,
      progression: '+1.2%',
      status: 'PENDING',
    },
  });
  await prisma.kPIValue.create({
    data: {
      operatorId: onas.id,
      kpiId: tauxTraitement.id,
      period: '2025-01',
      value: 65.4,
      target: 75,
      progression: '+3.5%',
      status: 'PENDING',
    },
  });
  await prisma.kPIValue.create({
    data: {
      operatorId: gwcl.id,
      kpiId: tauxRecouvrement.id,
      period: '2025-01',
      value: 82.1,
      target: 88,
      progression: '+1.8%',
      status: 'PENDING',
    },
  });

  console.log('✓ Valeurs KPI créées');

  console.log('✅ Seeding terminé avec succès !');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
