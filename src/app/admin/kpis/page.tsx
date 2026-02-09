'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Eye,
  Edit,
  Trash2,
  Filter,
  Plus,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { useKPIs, type KPI } from '@/hooks/use-api';
import { toast } from '@/hooks/use-toast';

export default function AdminKPIsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [familyFilter, setFamilyFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [includeInactive, setIncludeInactive] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const { kpis, loading, createKPI, updateKPI, deleteKPI } = useKPIs({
    search: searchTerm || undefined,
    familyId: familyFilter || undefined,
    type: typeFilter || undefined,
    includeInactive,
  });

  const totalPages = kpis ? Math.ceil(kpis.length / pageSize) : 0;
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedKPIs = kpis ? kpis.slice(startIndex, startIndex + pageSize) : [];

  const getTypeBadge = (type: KPI['type']) => {
    return type === 'CALCULATED' ? (
      <Badge className="bg-purple-50 text-purple-700">Calculé</Badge>
    ) : (
      <Badge className="bg-gray-100 text-gray-700">Direct</Badge>
    );
  };

  const getStatusBadge = (status: KPI['status']) => {
    return status === 'ACTIVE' ? (
      <Badge className="bg-green-50 text-green-700">Actif</Badge>
    ) : (
      <Badge variant="outline" className="border-gray-300 text-gray-500">Inactif</Badge>
    );
  };

  const getAccessBadge = (access: KPI['access']) => {
    return access === 'PUBLIC' ? (
      <Badge className="bg-emerald-50 text-emerald-700">Public</Badge>
    ) : (
      <Badge variant="outline" className="bg-amber-50 text-amber-700">Membre</Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Indicateurs</h1>
          <p className="text-gray-500">Gestion des KPIs et formules de calcul</p>
        </div>
        <Button className="bg-[#2D338F] hover:bg-[#3d47a8]">
          <Plus className="mr-2 h-5 w-5" />
          Nouvel indicateur
        </Button>
      </div>

      {/* Filtres */}
      <Card className="border-0 shadow-md">
        <CardContent className="p-4">
          {loading ? (
            <div className="flex justify-center h-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-4">
              <div className="relative flex-1 md:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Rechercher un indicateur..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={familyFilter}
                onChange={(e) => setFamilyFilter(e.target.value)}
                className="rounded border border-gray-300 px-4 py-2"
              >
                <option value="">Toutes les familles</option>
                <option value="1">Financier</option>
                <option value="2">Technique</option>
                <option value="3">Commercial</option>
                <option value="4">Qualité de service</option>
                <option value="5">Ressources humaines</option>
                <option value="6">Environnemental</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded border border-gray-300 px-4 py-2"
              >
                <option value="">Tous les types</option>
                <option value="CALCULATED">Calculé</option>
                <option value="DIRECT">Direct</option>
              </select>
              <label className="flex items-center space-x-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={includeInactive}
                  onChange={(e) => setIncludeInactive(e.target.checked)}
                  className="h-4 w-4"
                />
                Afficher inactifs
              </label>
              <Filter className="h-5 w-5 text-gray-400 mt-auto" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tableau */}
      <Card className="border-0 shadow-md">
        <CardContent className="p-0">
          {loading ? (
            <div className="flex justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
            </div>
          ) : !kpis || kpis.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              {searchTerm || familyFilter || typeFilter ? "Aucun résultat trouvé" : "Aucune donnée"}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Nom</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Famille</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Périodicité</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Mesure</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Statut</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Accès</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedKPIs.map((kpi) => (
                    <tr key={kpi.id} className="border-b border-gray-100 hover:bg-blue-50/50">
                      <td className="px-4 py-3 font-medium text-gray-900">{kpi.nameFr}</td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className="bg-blue-50 text-blue-700">
                          {kpi.family?.nameFr || '-'}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        {getTypeBadge(kpi.type)}
                      </td>
                      <td className="px-4 py-3 text-gray-600">{kpi.periodicity}</td>
                      <td className="px-4 py-3 text-gray-600">{kpi.measure}</td>
                      <td className="px-4 py-3">
                        {getStatusBadge(kpi.status)}
                      </td>
                      <td className="px-4 py-3">
                        {getAccessBadge(kpi.access)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            className="rounded p-1.5 text-gray-500 transition-colors hover:bg-blue-100 hover:text-blue-600"
                            title="Voir les détails"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            className="rounded p-1.5 text-gray-500 transition-colors hover:bg-blue-100 hover:text-blue-600"
                            title="Modifier"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            className="rounded p-1.5 text-red-500 transition-colors hover:bg-red-100"
                            title="Supprimer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {!loading && kpis && kpis.length > 0 && (
            <div className="flex items-center justify-between border-t border-gray-200 px-4 py-4">
              <span className="text-sm text-gray-600">
                Affichage {startIndex + 1}-{Math.min(startIndex + pageSize, kpis.length)} sur {kpis.length}
              </span>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  <ToggleLeft className="h-4 w-4" />
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 5).map(page => (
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
                  <ToggleRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
