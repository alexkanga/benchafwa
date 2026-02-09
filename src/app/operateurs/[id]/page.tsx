'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Calendar,
  Users,
  Building,
  Eye,
  TrendingUp,
  Check
} from 'lucide-react';

interface Operator {
  id: string;
  name: string;
  acronym: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  isMember: boolean;
  personnelNumber: number;
  organizationType: string;
  createdAt: string;
  country: string;
  region: string;
  city: string;
  revenue: string;
  totalEmployees: number;
  maleEmployees: number;
  femaleEmployees: number;
  category: string;
}

interface Indicator {
  id: string;
  name: string;
  family: string;
  periodicity: string;
  measure: string;
  average: number;
  status: string;
}

const mockOperator: Operator = {
  id: '1',
  name: 'SODECI',
  acronym: 'SODECI',
  email: 'contact@sodeci.ci',
  phone: '+225 27 22 00 00',
  website: 'www.sodeci.ci',
  address: 'Boulevard de la République, Abidjan',
  isMember: true,
  personnelNumber: 3500,
  organizationType: 'Société d\'État',
  createdAt: '1995-03-15',
  country: 'Côte d\'Ivoire',
  region: 'Afrique de l\'Ouest',
  city: 'Abidjan',
  revenue: '120 000 000 000 FCFA',
  totalEmployees: 3500,
  maleEmployees: 2200,
  femaleEmployees: 1300,
  category: 'Grand opérateur'
};

const mockIndicators: Indicator[] = [
  {
    id: '1',
    name: 'Taux de recouvrement',
    family: 'Financier',
    periodicity: 'Mensuelle',
    measure: '%',
    average: 47.84,
    status: 'Publique'
  },
  {
    id: '2',
    name: 'Continuité du service',
    family: 'Technique',
    periodicity: 'Mensuelle',
    measure: '%',
    average: 95.42,
    status: 'Publique'
  },
  {
    id: '3',
    name: 'Performance du réseau',
    family: 'Technique',
    periodicity: 'Annuelle',
    measure: '%',
    average: 82.15,
    status: 'Membre'
  },
  {
    id: '4',
    name: 'Taux de couverture',
    family: 'Commercial',
    periodicity: 'Mensuelle',
    measure: '%',
    average: 68.73,
    status: 'Publique'
  },
  {
    id: '5',
    name: 'Productivité',
    family: 'Ressources humaines',
    periodicity: 'Mensuelle',
    measure: 'abonnés/agent',
    average: 312.5,
    status: 'Membre'
  }
];

const families = ['Toutes', 'Financier', 'Technique', 'Commercial', 'Ressources humaines'];

export default function OperatorDetailsPage({ params }: { params: { id: string } }) {
  const [selectedFamily, setSelectedFamily] = useState('Toutes');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIndicator, setSelectedIndicator] = useState<Indicator | null>(null);
  const [activeChart, setActiveChart] = useState('courbe');
  const pageSize = 5;

  // Filtrage des indicateurs
  const filteredIndicators = mockIndicators.filter(indicator => {
    const matchesFamily = selectedFamily === 'Toutes' || indicator.family === selectedFamily;
    return matchesFamily;
  });

  // Pagination
  const totalPages = Math.ceil(filteredIndicators.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedIndicators = filteredIndicators.slice(startIndex, startIndex + pageSize);

  // Fonction pour générer les mini-barres de performance
  const generatePerformanceBars = (average: number) => {
    const bars = Math.round(average / 20);
    return Array(5).fill(0).map((_, i) => (
      <div
        key={i}
        className={`h-2 w-1 ${
          i < bars ? 'bg-green-500' : 'bg-gray-200'
        }`}
      />
    ));
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />

      <div className="container mx-auto flex-grow px-4 py-8">
        {/* Bloc Profil opérateur */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* Colonne gauche - Carte identité */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Profil opérateur</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Logo */}
              <div className="flex h-24 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-800">
                <Building className="h-12 w-12 text-white" />
              </div>

              {/* Infos contact */}
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Building className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Nom de l'entreprise</div>
                    <div className="text-sm font-semibold text-gray-900">{mockOperator.name}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Building className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Sigle</div>
                    <div className="text-sm font-semibold text-gray-900">{mockOperator.acronym}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="text-sm text-gray-900">{mockOperator.email}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Téléphone</div>
                    <div className="text-sm text-gray-900">{mockOperator.phone}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Site internet</div>
                    <div className="text-sm text-blue-600 underline">{mockOperator.website}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />
                  <div className="flex-1">
                    <div className="text-sm text-gray-500">Adresse</div>
                    <div className="text-sm text-gray-900">{mockOperator.address}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Colonne droite - Caractéristiques */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Caractéristiques</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="divide-y">
                <div className="flex items-center justify-between py-3">
                  <span className="text-sm text-gray-600">Est membre ?</span>
                  <Badge className={mockOperator.isMember ? 'bg-emerald-500 text-white' : 'bg-gray-200 text-gray-700'}>
                    {mockOperator.isMember ? 'Oui' : 'Non'}
                  </Badge>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-sm text-gray-600">Personnel number</span>
                  <span className="text-sm font-semibold text-gray-900">{mockOperator.personnelNumber}</span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-sm text-gray-600">Type d'organisation</span>
                  <span className="text-sm font-semibold text-gray-900">{mockOperator.organizationType}</span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-sm text-gray-600">Date de création</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {new Date(mockOperator.createdAt).toLocaleDateString('fr-FR')}
                  </span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-sm text-gray-600">Pays / Région / Ville</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {mockOperator.country} / {mockOperator.region} / {mockOperator.city}
                  </span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-sm text-gray-600">Chiffre d'affaire</span>
                  <span className="text-sm font-semibold text-gray-900">{mockOperator.revenue}</span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-sm text-gray-600">Nombre total d'employés</span>
                  <span className="text-sm font-semibold text-gray-900">{mockOperator.totalEmployees}</span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-sm text-gray-600">Hommes / Femmes</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {mockOperator.maleEmployees} / {mockOperator.femaleEmployees}
                  </span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-sm text-gray-600">Catégorie</span>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700">
                    {mockOperator.category}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bloc Liste des indicateurs */}
        <Card className="mb-8 border-0 shadow-md">
          <CardHeader>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <CardTitle>Liste des indicateurs</CardTitle>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-2">
                  <label className="text-sm text-gray-600">Famille:</label>
                  <select
                    value={selectedFamily}
                    onChange={(e) => {
                      setSelectedFamily(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="rounded border border-gray-300 px-3 py-2 text-sm"
                  >
                    {families.map(family => (
                      <option key={family} value={family}>{family}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <Input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                    className="w-40"
                  />
                  <span>à</span>
                  <Input
                    type="date"
                    value={dateRange.end}
                    onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                    className="w-40"
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Tableau */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">NOM</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">FAMILLE</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">PÉRIODICITÉ</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">MESURE</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">MOYENNE</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">STATUT</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedIndicators.map((indicator) => (
                    <tr
                      key={indicator.id}
                      className="cursor-pointer border-b border-gray-100 transition-colors hover:bg-blue-50/50"
                      onClick={() => setSelectedIndicator(indicator)}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="h-4 w-4 text-gray-400" />
                          <span className="font-medium text-gray-900">{indicator.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{indicator.family}</td>
                      <td className="px-4 py-3 text-gray-600">{indicator.periodicity}</td>
                      <td className="px-4 py-3 text-gray-600">{indicator.measure}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-gray-900">{indicator.average.toFixed(2)}</span>
                          <div className="flex space-x-0.5">
                            {generatePerformanceBars(indicator.average)}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className={
                          indicator.status === 'Publique' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                        }>
                          {indicator.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedIndicator(indicator);
                          }}
                          className="rounded p-1.5 text-gray-500 transition-colors hover:bg-blue-100 hover:text-blue-600"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-gray-600">Afficher: {pageSize} / page</span>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  Précédent
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <Button
                    key={page}
                    variant={currentPage === page ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Suivant
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Zone Détails de l'indicateur sélectionné */}
        {selectedIndicator && (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Panneau gauche - Détails */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Détails</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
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
                  <div className="text-sm text-gray-700">
                    Indicateur de performance pour le secteur de l'eau et de l'assainissement
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Mode de calcul</div>
                  <div className="rounded bg-gray-100 px-3 py-2 text-sm font-mono text-gray-900">
                    (Valeur totale / Total × 100)
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Panneau droite haut - Visualisation */}
            <div className="lg:col-span-2">
              <Card className="mb-6 border-0 shadow-md">
                <CardHeader>
                  <CardTitle>Evolution par rapport au temps</CardTitle>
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
                        <div className="text-center">
                          <div className="mb-4 flex h-48 items-end justify-center space-x-2">
                            {Array.from({ length: 8 }, (_, i) => (
                              <div
                                key={i}
                                className="w-8 bg-blue-600 transition-all hover:bg-blue-700"
                                style={{
                                  height: `${40 + Math.random() * 40}%`,
                                  minHeight: '20px'
                                }}
                              />
                            ))}
                          </div>
                          <div className="flex justify-center space-x-2 text-xs text-gray-500">
                            {Array.from({ length: 8 }, (_, i) => (
                              <span key={i}>0{i + 1}/2024</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="histogramme" className="mt-4">
                      <div className="aspect-video flex items-center justify-center rounded-lg bg-gray-50">
                        <div className="text-center text-gray-500">Histogramme - {selectedIndicator.name}</div>
                      </div>
                    </TabsContent>

                    <TabsContent value="camembert" className="mt-4">
                      <div className="aspect-video flex items-center justify-center rounded-lg bg-gray-50">
                        <div className="text-center text-gray-500">Camembert - {selectedIndicator.name}</div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* Panneau droite bas - Liste des données */}
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <CardTitle>Liste des données de l'opérateur</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">OPÉRATEURS</th>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">MOYENNE</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-100">
                          <td className="px-4 py-3 text-gray-900">{mockOperator.name}</td>
                          <td className="px-4 py-3 text-gray-900">{selectedIndicator.average.toFixed(2)}</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="px-4 py-3 text-gray-900">ONEE</td>
                          <td className="px-4 py-3 text-gray-900">{(selectedIndicator.average * 0.95).toFixed(2)}</td>
                        </tr>
                        <tr className="border-b border-gray-100">
                          <td className="px-4 py-3 text-gray-900">ONEP</td>
                          <td className="px-4 py-3 text-gray-900">{(selectedIndicator.average * 0.92).toFixed(2)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
