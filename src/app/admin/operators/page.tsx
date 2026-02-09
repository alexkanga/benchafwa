"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Eye,
  Edit,
  Trash2,
  Filter,
  Download,
  Building2,
  MapPin,
  Users,
  Clock,
} from "lucide-react";
import {
  useOperators,
  type Operator,
} from "@/hooks/use-api";
import { toast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AdminOperatorsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const { operators, loading, stats, refetch } = useOperators({
    searchTerm,
    status: statusFilter === "all" ? undefined : statusFilter,
  });

  const getStatusBadge = (status: Operator["status"]) => {
    switch (status) {
      case "ACTIVE":
        return <Badge className="bg-green-50 text-green-700">Actif</Badge>;
      case "PENDING":
        return <Badge variant="outline" className="bg-amber-50 text-amber-700">En attente</Badge>;
      case "INACTIVE":
        return <Badge variant="secondary" className="text-gray-700">Inactif</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getMemberBadge = (isMember: boolean) => {
    if (isMember) {
      return <Badge className="bg-[#039A5A] text-white">Oui</Badge>;
    }
    return null;
  };

  const handleActivate = async (id: string, name: string) => {
    const response = await fetch(`/api/admin/operators/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "ACTIVE" }),
    });

    if (response.ok) {
      toast({
        title: "Succès",
        description: `${name} activé avec succès`,
      });
      refetch();
    } else {
      toast({
        title: "Erreur",
        variant: "destructive",
        description: "Erreur lors de l'activation",
      });
    }
  };

  const handleSuspend = async (id: string, name: string) => {
    if (confirm(`Voulez-vous vraiment suspendre ${name} ?`)) {
      const response = await fetch(`/api/admin/operators/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status: "INACTIVE" }),
      });

      if (response.ok) {
        toast({
          title: "Succès",
          description: `${name} suspendu avec succès`,
        });
        refetch();
      }
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (confirm(`Voulez-vous vraiment supprimer l'opérateur ${name} ?`)) {
      const response = await fetch(`/api/admin/operators/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast({
          title: "Succès",
          description: `Opérateur ${name} supprimé avec succès`,
          variant: "default",
        });
        refetch();
      }
    }
  };

  const totalPages = Math.ceil((operators || []).length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedOperators = (operators || []).slice(startIndex, startIndex + pageSize);

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Opérateurs</h1>
          <p className="text-gray-500">Gestion des opérateurs d'eau et d'assainissement</p>
        </div>
        <Button className="bg-[#2D338F] hover:bg-[#3d47a8]">
          + Nouvel opérateur
        </Button>
      </div>

      {/* Cards statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats?.total || 0}</div>
            <p className="text-sm text-gray-600">Opérateurs totaux</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Actifs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#039A5A]">{stats?.byStatus?.ACTIVE || 0}</div>
            <p className="text-sm text-gray-600">Opérateurs actifs</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>En attente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600">{stats?.byStatus?.PENDING || 0}</div>
            <p className="text-sm text-gray-600">En attente</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Inactifs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-600">{stats?.byStatus?.INACTIVE || 0}</div>
            <p className="text-sm text-gray-600">Opérateurs inactifs</p>
          </CardContent>
        </Card>
      </div>

      {/* Filtres */}
      <Card>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Rechercher un opérateur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full md:w-64"
              />
            </div>
            <div>
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-md border border-gray-300 px-4 py-2"
              >
                <option value="all">Tous les statuts</option>
                <option value="active">Actifs</option>
                <option value="pending">En attente</option>
                <option value="inactive">Inactifs</option>
              </select>
            </div>
            <Button variant="outline" className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span className="text-sm text-gray-600">Exporter</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tableau */}
      <Card>
        <CardHeader>
          <CardTitle>Opérateurs ({operators?.length || 0})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-blue-900"></div>
            </div>
          ) : (operators || []).length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              Aucun opérateur trouvé
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Opérateur
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Code
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Pays / Ville
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Catégorie
                    </th>
                    <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Statut
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Membre
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Capital
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Employés
                    </th>
                    <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date création
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedOperators.map((operator) => (
                    <tr key={operator.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100">
                            <Building2 className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{operator.name}</div>
                            <div className="text-sm text-gray-600">{operator.code}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {operator.city ? `${operator.city} / ${operator.country}` : operator.country || "Afrique"}
                      </td>
                      <td className="px-6 py-4">
                        {operator.category?.nameFr || "-"}
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(operator.status)}
                      </td>
                      <td className="px-6 py-4">
                        {getMemberBadge(operator.isMember)}
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        {operator.capital ? `${operator.capital}€` : "-"}
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900">{operator.employees || 0}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {new Date(operator.createdAt).toLocaleDateString("fr-FR")}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {/* TODO: Open details modal */}}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {/* TODO: Open edit modal */}}
                          >
                            <Edit className="h-4 w-4 text-blue-600" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => operator.status !== "ACTIVE" ? handleActivate(operator.id, operator.name) : handleSuspend(operator.id, operator.name)}
                            title={operator.status === "ACTIVE" ? "Suspendre" : "Activer"}
                            disabled={loading}
                          >
                            <Clock className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(operator.id, operator.name)}
                            className="text-red-600 hover:text-red-700"
                            disabled={loading}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4">
            <span className="text-sm text-gray-600">
              Affichage {(currentPage - 1) * pageSize}-{Math.min(currentPage * pageSize, (operators || []).length)} sur {(operators || []).length}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                Précédent
              </Button>
              {Array.from({ length: totalPages }, (_, i) => (
                <Button
                  key={i + 1}
                  variant={currentPage === i + 1 ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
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
    </div>
  );
}
