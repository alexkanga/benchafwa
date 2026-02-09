'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar,
  RefreshCw,
  RotateCcw,
  Download,
  ZoomIn,
  ZoomOut,
  Home as HomeIcon
} from 'lucide-react';

const families = ['Sélectionner une famille...', 'Technique', 'Financier', 'Commercial', 'Ressources humaines', 'Qualité service'];
const indicators = ['Sélectionner un indicateur...', 'Taux de recouvrement', 'Taux de couverture', 'Continuité du service', 'Performance du réseau'];
const regions = ['Toutes les régions', 'Afrique du Centre', 'Afrique Australe', 'Afrique du Nord', 'Afrique de l\'Est', 'Afrique de l\'Ouest'];
const countries = ['Côte d\'Ivoire', 'Maroc', 'Bénin', 'Sénégal', 'Tunisie', 'Kenya', 'Togo', 'Ouganda'];
const operators = ['SODECI', 'ONEE', 'ONEP', 'SDE', 'SONEDE', 'CIE', 'DEWSA', 'NWSC'];

export default function BenchmarkPage() {
  const [selectedFamily, setSelectedFamily] = useState('');
  const [selectedIndicator, setSelectedIndicator] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('Toutes les régions');
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [selectedOperators, setSelectedOperators] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [isFiltered, setIsFiltered] = useState(false);
  const [activeChart, setActiveChart] = useState('courbe');

  const toggleCountry = (country: string) => {
    setSelectedCountries(prev =>
      prev.includes(country)
        ? prev.filter(c => c !== country)
        : [...prev, country]
    );
  };

  const toggleOperator = (operator: string) => {
    setSelectedOperators(prev =>
      prev.includes(operator)
        ? prev.filter(o => o !== operator)
        : [...prev, operator]
    );
  };

  const resetFilters = () => {
    setSelectedFamily('');
    setSelectedIndicator('');
    setSelectedRegion('Toutes les régions');
    setSelectedCountries([]);
    setSelectedOperators([]);
    setDateRange({ start: '', end: '' });
    setIsFiltered(false);
  };

  const applyFilters = () => {
    setIsFiltered(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />

      {/* Bandeau titre de page */}
      <section className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">BENCHMARK</h1>
            <div className="flex items-center space-x-2">
              <p className="text-xl text-gray-600">Améliorer la performance</p>
              <div className="h-0.5 flex-1 bg-blue-600" />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto flex-grow px-4 py-8">
        {/* Carte Filtre sur les données des indicateurs */}
        <Card className="mb-8 border-0 shadow-md">
          <CardContent className="p-6">
            {/* Ligne période + actions */}
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center space-x-4">
                <Calendar className="h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  className="rounded border border-gray-300 px-3 py-2 text-sm"
                />
                <span className="text-gray-500">à</span>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="rounded border border-gray-300 px-3 py-2 text-sm"
                />
              </div>
              
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetFilters}
                  className="flex items-center space-x-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Réinitialiser</span>
                </Button>
                <Button
                  size="sm"
                  onClick={applyFilters}
                  className="flex items-center space-x-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Actualiser</span>
                </Button>
              </div>
            </div>

            {/* Ligne des filtres */}
            <div className="grid gap-4 md:grid-cols-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Famille d'indicateur
                </label>
                <select
                  value={selectedFamily}
                  onChange={(e) => setSelectedFamily(e.target.value)}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                >
                  {families.map(family => (
                    <option key={family} value={family}>{family}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Indicateur
                </label>
                <select
                  value={selectedIndicator}
                  onChange={(e) => setSelectedIndicator(e.target.value)}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                >
                  {indicators.map(indicator => (
                    <option key={indicator} value={indicator}>{indicator}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Région
                </label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                >
                  {regions.map(region => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Pays
                </label>
                <div className="max-h-32 overflow-y-auto space-y-1 rounded border border-gray-300 p-2">
                  {countries.map(country => (
                    <label key={country} className="flex cursor-pointer items-start space-x-2">
                      <input
                        type="checkbox"
                        checked={selectedCountries.includes(country)}
                        onChange={() => toggleCountry(country)}
                        className="mt-1 h-4 w-4"
                      />
                      <span className="text-sm text-gray-700">{country}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  <span className="text-red-500">*</span> Opérateurs
                </label>
                <div className="max-h-32 overflow-y-auto space-y-1 rounded border border-gray-300 p-2">
                  {operators.map(operator => (
                    <label key={operator} className="flex cursor-pointer items-start space-x-2">
                      <input
                        type="checkbox"
                        checked={selectedOperators.includes(operator)}
                        onChange={() => toggleOperator(operator)}
                        className="mt-1 h-4 w-4"
                      />
                      <span className="text-sm text-gray-700">{operator}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Info de contexte */}
            <div className="mt-4 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-900">
              <strong>Périodicité :</strong> Périodicité mensuelle
            </div>
          </CardContent>
        </Card>

        {/* Zone Résultats/Analyse */}
        {isFiltered ? (
          <>
            {/* KPI Cards */}
            <div className="mb-8 grid gap-6 md:grid-cols-3">
              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="text-sm text-gray-500">Nombre de valeurs prélevées</div>
                  <div className="mt-2 text-4xl font-bold text-gray-900">49</div>
                  <div className="mt-1 text-xs text-gray-400">Formule de calcul disponible</div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="text-sm text-gray-500">Moyenne</div>
                  <div className="mt-2 text-4xl font-bold text-gray-900">48.0%</div>
                  <div className="mt-1 text-xs text-gray-400">Formule de calcul disponible</div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="text-sm text-gray-500">Médiane</div>
                  <div className="mt-2 text-4xl font-bold text-gray-900">6%</div>
                  <div className="mt-1 text-xs text-gray-400">Formule de calcul disponible</div>
                </CardContent>
              </Card>
            </div>

            {/* Visualisations */}
            <div className="mb-8 grid gap-6 lg:grid-cols-2">
              {/* Carte gauche - Donut */}
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle>Moyenne des données prélevées</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center py-8">
                    <div className="relative h-48 w-48">
                      <svg viewBox="0 0 100 100" className="h-full w-full">
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="20"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#2563eb"
                          strokeWidth="20"
                          strokeDasharray="251.2"
                          strokeDashoffset="125.6"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-4xl font-bold text-gray-900">48.0%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 rounded bg-gray-100 px-4 py-2 text-center text-sm font-mono text-gray-700">
                    Moyenne = Somme des valeurs / Nombre de valeurs
                  </div>
                </CardContent>
              </Card>

              {/* Carte droite - Graph principal */}
              <Card className="border-0 shadow-md">
                <CardHeader className="flex items-center justify-between">
                  <CardTitle>Évolution par rapport au temps</CardTitle>
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="sm">
                      <ZoomOut className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <ZoomIn className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <HomeIcon className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs value={activeChart} onValueChange={setActiveChart} className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="courbe">Courbe</TabsTrigger>
                      <TabsTrigger value="histogramme">Histogramme</TabsTrigger>
                      <TabsTrigger value="camembert">Camembert</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="courbe" className="mt-4">
                      <div className="aspect-video flex items-center justify-center rounded-lg bg-gray-50">
                        <div className="w-full px-8">
                          <div className="mb-4 flex h-64 items-end justify-center space-x-6">
                            {['SODECI', 'ONEE', 'ONEP', 'SDE'].map((op, i) => (
                              <div key={op} className="flex-1">
                                <div
                                  className={`w-full transition-all hover:opacity-80 ${
                                    i === 0 ? 'bg-blue-600' : i === 1 ? 'bg-green-600' : i === 2 ? 'bg-purple-600' : 'bg-amber-600'
                                  }`}
                                  style={{
                                    height: `${40 + Math.random() * 45}%`,
                                    minHeight: '20px'
                                  }}
                                />
                                <div className="mt-2 text-center text-xs font-medium text-gray-700">{op}</div>
                              </div>
                            ))}
                          </div>
                          <div className="flex justify-center space-x-6 text-xs text-gray-500">
                            {['01/2024', '04/2024', '07/2024', '10/2024', '01/2025', '04/2025'].map(date => (
                              <span key={date}>{date}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="histogramme" className="mt-4">
                      <div className="aspect-video flex items-center justify-center rounded-lg bg-gray-50">
                        <div className="text-center">
                          <div className="mb-4 flex h-64 items-end justify-center space-x-4">
                            {['01/2024', '04/2024', '07/2024', '10/2024', '01/2025', '04/2025'].map((date, i) => (
                              <div key={date} className="flex-1 space-y-1">
                                <div className="flex h-48 items-end justify-center space-x-2">
                                  <div className="w-8 bg-blue-600" style={{ height: `${45 + Math.random() * 35}%` }} />
                                  <div className="w-8 bg-green-600" style={{ height: `${40 + Math.random() * 40}%` }} />
                                  <div className="w-8 bg-purple-600" style={{ height: `${35 + Math.random() * 45}%` }} />
                                </div>
                                <div className="text-center text-xs text-gray-600">{date}</div>
                              </div>
                            ))}
                          </div>
                          <div className="mt-4 flex items-center justify-center space-x-4 text-sm">
                            <div className="flex items-center space-x-1">
                              <div className="h-3 w-3 rounded-full bg-blue-600" />
                              <span className="text-gray-700">SODECI</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <div className="h-3 w-3 rounded-full bg-green-600" />
                              <span className="text-gray-700">ONEE</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <div className="h-3 w-3 rounded-full bg-purple-600" />
                              <span className="text-gray-700">ONEP</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="camembert" className="mt-4">
                      <div className="aspect-video flex items-center justify-center rounded-lg bg-gray-50">
                        <div className="text-center">
                          <div className="relative h-64 w-64">
                            <svg viewBox="0 0 100 100" className="h-full w-full">
                              <circle cx="50" cy="50" r="40" fill="#2563eb" />
                              <path d="M 50 10 A 40 40 0 0 1 90 50 L 50 50 Z" fill="#16a34a" />
                              <path d="M 50 10 A 40 40 0 0 1 50 90 L 50 50 Z" fill="#ca8a04" />
                            </svg>
                          </div>
                          <div className="mt-4 flex items-center justify-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <div className="h-3 w-3 rounded-full bg-blue-600" />
                              <span className="text-sm text-gray-700">SODECI (48.2%)</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <div className="h-3 w-3 rounded-full bg-green-600" />
                              <span className="text-sm text-gray-700">ONEE (38.7%)</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <div className="h-3 w-3 rounded-full bg-amber-600" />
                              <span className="text-sm text-gray-700">ONEP (13.1%)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* Tableau détaillé */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Liste des données des opérateurs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">OPÉRATEURS</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">MOYENNE</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">01/01/2024</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">01/07/2024</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">01/01/2025</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">01/07/2025</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedOperators.length > 0 ? selectedOperators.map((operator, index) => (
                        <tr key={operator} className="border-b border-gray-100">
                          <td className="px-4 py-3 font-medium text-gray-900">{operator}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center space-x-2">
                              <span>{(40 + index * 5).toFixed(2)}%</span>
                              <div className="flex space-x-0.5">
                                {Array(5).fill(0).map((_, i) => (
                                  <div
                                    key={i}
                                    className={`h-2 w-1 ${
                                      i < 2 ? 'bg-green-500' : 'bg-gray-200'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-gray-600">{(38 + index * 3).toFixed(2)}%</td>
                          <td className="px-4 py-3 text-gray-600">{(42 + index * 4).toFixed(2)}%</td>
                          <td className="px-4 py-3 text-gray-600">{(45 + index * 5).toFixed(2)}%</td>
                          <td className="px-4 py-3 text-gray-600">{(48 + index * 6).toFixed(2)}%</td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan={6} className="px-4 py-12 text-center text-gray-500">
                            Sélectionnez au moins 2 opérateurs pour voir les données
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          /* État vide */
          <Card className="border-0 shadow-md">
            <CardContent className="py-24 text-center">
              <div className="flex flex-col items-center space-y-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-50">
                  <Calendar className="h-12 w-12 text-blue-400" />
                </div>
                <p className="text-xl font-semibold text-gray-900">
                  Veuillez sélectionner les options pour faire l'analyse
                </p>
                <p className="text-gray-500">
                  Les champs marqués d'un astérisque rouge (*) sont obligatoires
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Footer />
    </div>
  );
}
