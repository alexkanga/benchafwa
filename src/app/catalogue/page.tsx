'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Eye, 
  Lock, 
  TrendingUp,
  Filter,
  Plus,
  ZoomIn
} from 'lucide-react';

interface Indicator {
  id: string;
  name: string;
  family: string;
  periodicity: string;
  measure: string;
  average: number;
  isPublic: boolean;
  description: string;
  calculationMode: string;
}

interface IndicatorData {
  date: string;
  value: number;
}

const mockIndicators: Indicator[] = [
  {
    id: '1',
    name: 'Taux de recouvrement',
    family: 'Financier',
    periodicity: 'Mensuelle',
    measure: '%',
    average: 47.84,
    isPublic: true,
    description: 'Ratio des montants recouvrés sur les montants facturés',
    calculationMode: 'Montant recouvré / Montant facturé × 100'
  },
  {
    id: '2',
    name: 'Continuité du service',
    family: 'Technique',
    periodicity: 'Mensuelle',
    measure: '%',
    average: 95.42,
    isPublic: true,
    description: 'Taux de disponibilité du service d\'eau',
    calculationMode: 'Heures de service / Heures totales × 100'
  },
  {
    id: '3',
    name: 'Performance du réseau',
    family: 'Technique',
    periodicity: 'Annuelle',
    measure: '%',
    average: 82.15,
    isPublic: false,
    description: 'Taux de conformité aux normes de pression',
    calculationMode: 'Points conformes / Points contrôlés × 100'
  },
  {
    id: '4',
    name: 'Taux de couverture',
    family: 'Commercial',
    periodicity: 'Mensuelle',
    measure: '%',
    average: 68.73,
    isPublic: true,
    description: 'Population desservie / Population totale × 100',
    calculationMode: 'Population desservie / Population totale × 100'
  },
  {
    id: '5',
    name: 'Productivité',
    family: 'Ressources humaines',
    periodicity: 'Mensuelle',
    measure: 'abonnés/agent',
    average: 312.5,
    isPublic: false,
    description: 'Nombre d\'abonnés par agent de service',
    calculationMode: 'Total abonnés / Effectif agents'
  },
  {
    id: '6',
    name: 'Taux de plaintes',
    family: 'Qualité service',
    periodicity: 'Mensuelle',
    measure: 'plaintes/1000 abonnés',
    average: 12.3,
    isPublic: true,
    description: 'Nombre de plaintes pour 1000 abonnés',
    calculationMode: 'Plaintes × 1000 / Total abonnés'
  }
];

const families = ['Toutes', 'Financier', 'Technique', 'Commercial', 'Ressources humaines', 'Qualité service'];

const pageSizeOptions = [10, 15, 20, 25, 50];

export default function CataloguePage() {
  const [selectedFamily, setSelectedFamily] = useState('Toutes');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(14);
  const [selectedIndicator, setSelectedIndicator] = useState<Indicator | null>(null);
  const [activeChart, setActiveChart] = useState('courbe');

  // Filtrage des indicateurs
  const filteredIndicators = mockIndicators.filter(indicator => {
    const matchesFamily = selectedFamily === 'Toutes' || indicator.family === selectedFamily;
    const matchesSearch = indicator.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFamily && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredIndicators.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedIndicators = filteredIndicators.slice(startIndex, startIndex + pageSize);

  // Fonction pour générer les mini-barres de performance
  const generatePerformanceBars = (average: number) => {
    const bars = Math.round(average / 20); // Échelle: chaque barre = 20%
    return Array(5).fill(0).map((_, i) => (
      <div
        key={i}
        className={`h-2 w-1 ${
          i < bars ? 'bg-green-500' : 'bg-gray-200'
        }`}
      />
    ));
  };

  // Mock data pour les graphiques
  const mockChartData: IndicatorData[] = [
    { date: '01/01/2021', value: 42.5 },
    { date: '01/07/2021', value: 45.8 },
    { date: '01/01/2022', value: 48.2 },
    { date: '01/07/2022', value: 47.1 },
    { date: '01/01/2023', value: 50.5 },
    { date: '01/07/2023', value: 49.3 },
    { date: '01/01/2024', value: 52.1 },
    { date: '01/07/2024', value: 51.5 }
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />

      {/* En-tête de page */}
      <section className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">CATALOGUE DES INDICATEURS</h1>
              <div className="mt-2 h-1 w-24 bg-blue-600" />
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-500" />
                <select
                  value={selectedFamily}
                  onChange={(e) => {
                    setSelectedFamily(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
                >
                  {families.map(family => (
                    <option key={family} value={family}>
                      {family}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Rechercher un indicateur..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="pl-10 md:w-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zone principale - Layout 2 colonnes */}
      <div className="container mx-auto flex-grow px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Colonne gauche - Tableau des indicateurs */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-md">
              <CardContent className="p-0">
                {/* Tableau */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                          NOM
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                          FAMILLE
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                          PERIODICITÉ
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                          MESURE
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                          MOYENNE
                        </th>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">
                          ACTION
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedIndicators.map((indicator) => (
                        <tr
                          key={indicator.id}
                          className="cursor-pointer border-b border-gray-100 transition-colors hover:bg-blue-50/50"
                          onClick={() => setSelectedIndicator(indicator)}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                              <TrendingUp className="h-5 w-5 text-gray-400" />
                              <div>
                                <div className="font-medium text-gray-900">
                                  {indicator.name}
                                </div>
                                <div className="mt-1 text-xs text-gray-500">
                                  {indicator.description}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <Badge variant="outline" className="bg-blue-50 text-blue-700">
                              {indicator.family}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {indicator.periodicity}
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {indicator.measure}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium text-gray-900">
                                {indicator.average.toFixed(2)}
                              </span>
                              <div className="flex space-x-0.5">
                                {generatePerformanceBars(indicator.average)}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              {!indicator.isPublic && (
                                <Lock className="h-4 w-4 text-red-500" title="Réservé aux membres" />
                              )}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedIndicator(indicator);
                                }}
                                className="rounded p-1.5 text-gray-500 transition-colors hover:bg-blue-100 hover:text-blue-600"
                                title="Voir les détails"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Afficher:</span>
                    <select
                      value={pageSize}
                      onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none"
                    >
                      {pageSizeOptions.map(size => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                    <span className="text-sm text-gray-600">/ page</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="rounded-md px-3 py-1.5 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                    >
                      Précédent
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 5).map(page => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                          currentPage === page
                            ? 'bg-blue-600 font-medium text-white'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="rounded-md px-3 py-1.5 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                    >
                      Suivant
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Colonne droite - Panneaux Détails et Visualisation */}
          <div className="space-y-6">
            {/* Panneau Détails */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Détails</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedIndicator ? (
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm text-gray-500">Nom</div>
                      <div className="font-semibold text-gray-900">{selectedIndicator.name}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Famille</div>
                      <div className="text-gray-900">{selectedIndicator.family}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Périodicité</div>
                      <div className="text-gray-900">{selectedIndicator.periodicity}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Description</div>
                      <div className="text-sm text-gray-700">{selectedIndicator.description}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Mode de calcul</div>
                      <div className="rounded bg-gray-100 px-3 py-2 text-sm font-mono text-gray-900">
                        {selectedIndicator.calculationMode}
                      </div>
                    </div>
                    {!selectedIndicator.isPublic && (
                      <Badge variant="outline" className="flex w-fit items-center space-x-1 bg-amber-50 text-amber-700">
                        <Lock className="h-3 w-3" />
                        <span>Réservé aux membres</span>
                      </Badge>
                    )}
                  </div>
                ) : (
                  <p className="text-center text-sm text-gray-500">
                    Veuillez sélectionner un élément du tableau pour voir ses détails
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Panneau Visualisation */}
            {selectedIndicator && (
              <Card className="border-0 shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-bold">
                      {selectedIndicator.name}
                    </CardTitle>
                  </div>
                  <Button variant="ghost" size="sm">
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 rounded-lg bg-blue-50 px-4 py-2 text-sm text-blue-900">
                    <strong>NB:</strong> Le graphe représente la moyenne des données de l'indicateur de tous les opérateurs
                  </div>

                  <Tabs value={activeChart} onValueChange={setActiveChart} className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="courbe">Courbe</TabsTrigger>
                      <TabsTrigger value="histogramme">Histogramme</TabsTrigger>
                      <TabsTrigger value="camembert">Camembert</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="courbe" className="mt-4">
                      <div className="aspect-video flex items-center justify-center rounded-lg bg-gray-50">
                        <div className="text-center">
                          <div className="mb-4 flex h-48 items-end justify-center space-x-2">
                            {mockChartData.map((data, index) => (
                              <div key={index} className="group relative">
                                <div
                                  className="w-8 bg-blue-600 transition-all hover:bg-blue-700"
                                  style={{
                                    height: `${(data.value / 60) * 100}%`,
                                    minHeight: '20px'
                                  }}
                                />
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-gray-900 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                                  {data.value.toFixed(1)}%
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="flex justify-center space-x-2 text-xs text-gray-500">
                            {mockChartData.map((data, index) => (
                              <span key={index}>{data.date}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="histogramme" className="mt-4">
                      <div className="aspect-video flex items-center justify-center rounded-lg bg-gray-50">
                        <div className="text-center">
                          <div className="mb-4 flex h-48 items-end justify-center space-x-3">
                            <div className="flex flex-col items-center space-y-1">
                              <div className="w-16 bg-green-600" style={{ height: '60%' }} />
                              <span className="text-xs text-gray-600">2021</span>
                            </div>
                            <div className="flex flex-col items-center space-y-1">
                              <div className="w-16 bg-green-600" style={{ height: '75%' }} />
                              <span className="text-xs text-gray-600">2022</span>
                            </div>
                            <div className="flex flex-col items-center space-y-1">
                              <div className="w-16 bg-green-600" style={{ height: '85%' }} />
                              <span className="text-xs text-gray-600">2023</span>
                            </div>
                            <div className="flex flex-col items-center space-y-1">
                              <div className="w-16 bg-green-600" style={{ height: '90%' }} />
                              <span className="text-xs text-gray-600">2024</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="camembert" className="mt-4">
                      <div className="aspect-video flex items-center justify-center rounded-lg bg-gray-50">
                        <div className="relative h-48 w-48">
                          <svg viewBox="0 0 100 100" className="h-full w-full">
                            <circle cx="50" cy="50" r="40" fill="#2563eb" />
                            <path 
                              d="M 50 10 A 40 40 0 0 1 90 50 L 50 50 Z" 
                              fill="#16a34a"
                            />
                          </svg>
                          <div className="absolute bottom-0 left-0 right-0 flex justify-center space-x-4 text-xs">
                            <div className="flex items-center space-x-1">
                              <div className="h-3 w-3 rounded-full bg-blue-600" />
                              <span className="text-gray-700">48.2%</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <div className="h-3 w-3 rounded-full bg-green-600" />
                              <span className="text-gray-700">51.8%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="mt-4 flex justify-end">
                    <Button 
                      className="border-blue-600 text-blue-700 hover:bg-blue-50"
                      variant="outline"
                      asChild
                    >
                      <Link href="/benchmark">
                        Benchmark
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
