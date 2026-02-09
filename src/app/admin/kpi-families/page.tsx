'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  TrendingUp,
  Filter
} from 'lucide-react';
import { useKPIFamilies, type KPIFamily } from '@/hooks/use-api';
import { toast } from '@/hooks/use-toast';

export default function AdminKPIFamiliesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showInactive, setShowInactive] = useState(false);
  const { families, loading, createFamily, updateFamily, deleteFamily } = useKPIFamilies(searchTerm, showInactive);

  const activeFamilies = families ? families.filter(f => f.status === 'ACTIVE') : [];
  const totalKPIs = families ? families.reduce((sum, f) => sum + (f.kpis?.length || 0), 0) : 0;

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Familles d'indicateurs</h1>
          <p className="text-gray-500">Organisation et classification des KPIs</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="mr-2 h-5 w-5" />
          Nouvelle famille
        </Button>
      </div>

      {/* Card statistiques */}
      <Card className="border-0 shadow-md">
        <CardContent className="p-6">
          <div className="grid gap-6 md:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{families?.length || 0}</div>
              <p className="text-sm text-gray-600">Total familles</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{activeFamilies.length}</div>
              <p className="text-sm text-gray-600">Actives</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-600">{totalKPIs}</div>
              <p className="text-sm text-gray-600">Total KPIs</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">6</div>
              <p className="text-sm text-gray-600">Catégories</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filtres */}
      <Card className="border-0 shadow-md">
        <CardContent className="p-4">
          {loading ? (
            <div className="flex justify-center h-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
            </div>
          ) : (
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex-1 md:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Rechercher une famille..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={showInactive}
                    onChange={(e) => setShowInactive(e.target.checked)}
                    className="h-4 w-4"
                  />
                  Afficher inactifs
                </label>
                <Filter className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Grid des familles */}
      {loading ? (
        <div className="flex justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
        </div>
      ) : !families || families.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          {searchTerm ? "Aucun résultat trouvé" : "Aucune donnée"}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {families.map((family) => (
            <Card key={family.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                        <TrendingUp className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{family.nameFr}</CardTitle>
                        <p className="text-xs text-gray-500">{family.nameEn}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {family.status === 'INACTIVE' && (
                      <Badge variant="outline" className="border-gray-300 text-gray-500">
                        Inactif
                      </Badge>
                    )}
                    <Badge variant="outline" className="bg-blue-50 text-blue-700">
                      {family.kpis?.length || 0} KPIs
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">{family.descriptionFr}</p>
                <p className="text-xs text-gray-500 italic mb-4">{family.descriptionEn}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Ordre d'affichage: #{family.order}</span>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="text-red-500 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
