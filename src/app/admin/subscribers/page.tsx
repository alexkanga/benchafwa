"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Eye,
  Edit,
  Trash2,
  Clock,
  CheckCircle,
  XCircle,
  Filter,
} from "lucide-react";
import {
  useSubscribers,
  type Subscriber,
} from "@/hooks/use-api";
import { toast } from "@/hooks/use-toast";

export default function AdminSubscribersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const { subscribers, loading, stats, refetch } = useSubscribers({
    search: searchTerm,
    status: statusFilter === "all" ? undefined : statusFilter,
  });

  const handleStatusChange = (status: string) => {
    setStatusFilter(status);
  };

  const handleApprove = async (id: string) => {
    const response = await fetch(`/api/admin/subscribers/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "approve" }),
    });

    if (response.ok) {
      toast({
        title: "Succès",
        description: "Abonné approuvé avec succès",
      });
      refetch();
    }
  };

  const handleReject = async (id: string) => {
    const reason = prompt("Motif du rejet (optionnel) :");
    const response = await fetch(`/api/admin/subscribers/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reject", comment: reason || "" }),
    });

    if (response.ok) {
      toast({
        title: "Succès",
        description: "Abonné rejeté",
        variant: "destructive",
      });
      refetch();
    }
  };

  const handleSuspend = async (id: string) => {
    const response = await fetch(`/api/admin/subscribers/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "suspend" }),
    });

    if (response.ok) {
      toast({
        title: "Succès",
        description: "Abonné suspendu",
      });
      refetch();
    }
  };

  const handleActivate = async (id: string) => {
    const response = await fetch(`/api/admin/subscribers/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "activate" }),
    });

    if (response.ok) {
      toast({
        title: "Succès",
        description: "Abonné réactivé",
      });
      refetch();
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'abonné "${name}" ?`)) {
      const response = await fetch(`/api/admin/subscribers/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast({
          title: "Succès",
          description: "Abonné supprimé",
        });
        refetch();
      }
    }
  };

  const getStatusBadge = (status: Subscriber["status"]) => {
    switch (status) {
      case "ACTIVE":
        return <Badge className="bg-green-50 text-green-700">Actif</Badge>;
      case "PENDING":
        return <Badge variant="outline" className="bg-amber-50 text-amber-700">En attente</Badge>;
      case "SUSPENDED":
        return <Badge className="bg-red-50 text-red-700">Suspendu</Badge>;
      case "REJECTED":
        return <Badge variant="outline" className="bg-red-50 text-red-700">Rejeté</Badge>;
      case "CANCELLED":
        return <Badge variant="secondary" color="default">Annulé</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Liste des abonnés</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez les abonnements et utilisateurs de la plateforme</p>
        </div>
        <Button className="bg-[#2D338F] hover:bg-[#3d47a8]">
          + Nouvel abonné
        </Button>
      </div>

      {/* Cards statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="text-3xl font-bold text-gray-900">{stats?.total || 0}</div>
            <p className="text-sm text-gray-600">Total abonnés</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Actifs</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="text-3xl font-bold text-[#039A5A]">{stats?.byStatus?.ACTIVE || 0}</div>
            <p className="text-sm text-gray-600">Abonnés actifs</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">En attente</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="text-3xl font-bold text-amber-600">{stats?.byStatus?.PENDING || 0}</div>
            <p className="text-sm text-gray-600">En attente</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Suspendus</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="text-3xl font-bold text-red-600">{stats?.byStatus?.SUSPENDED || 0}</div>
            <p className="text-sm text-gray-600">Abonnés suspendus</p>
          </CardContent>
        </Card>
      </div>

      {/* Tableau */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Abonnés ({subscribers?.length || 0})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {/* Filtres */}
          <div className="flex flex-col gap-4 mb-6 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full md:w-64"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="rounded border border-gray-300 px-4 py-2"
              >
                <option value="all">Tous les statuts</option>
                <option value="ACTIVE">Actifs</option>
                <option value="PENDING">En attente</option>
                <option value="SUSPENDED">Suspendus</option>
              </select>
            </div>
          </div>

          {/* Onglets */}
          <Tabs defaultValue="pending" className="w-full">
            <TabsList>
              <TabsTrigger value="pending">En attente de traitement ({stats?.byStatus?.PENDING || 0})</TabsTrigger>
              <TabsTrigger value="validated">Validés ({stats?.byStatus?.ACTIVE || 0})</TabsTrigger>
              <TabsTrigger value="rejected">Rejetés ({stats?.byStatus?.REJECTED || 0})</TabsTrigger>
              <TabsTrigger value="suspended">Suspendus ({stats?.byStatus?.SUSPENDED || 0})</TabsTrigger>
            </TabsList>

            {/* En attente */}
            <TabsContent value="pending">
              {loading ? (
                <div className="flex justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
                </div>
              ) : subscribers?.filter(s => s.status === "PENDING").length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  Aucun abonné en attente
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4 accent-[#2D338F]" />
                          </div>
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Nom
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Organisation
                        </th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Statut
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date inscription
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {subscribers?.filter(s => s.status === "PENDING").map((subscriber) => (
                        <tr key={subscriber.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-2">
                              <input type="checkbox" className="w-4 h-4 accent-[#2D338F]" />
                              <div>
                                <div className="font-medium text-gray-900">
                                  {subscriber.firstName} {subscriber.lastName}
                                </div>
                                <div className="text-sm text-gray-600">
                                  {subscriber.email}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            {subscriber.organization || "-"}
                          </td>
                          <td className="px-6 py-4">
                            {getStatusBadge(subscriber.status)}
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-600">
                              {new Date(subscriber.createdAt).toLocaleDateString("fr-FR")}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => { /* TODO: Open details modal */}}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleApprove(subscriber.id)}
                                className="text-[#039A5A] hover:text-[#04b668]"
                              >
                                <span className="sr-only">Approuver</span>
                                <CheckCircle className="h-4 w-4 text-emerald-600" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleReject(subscriber.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <XCircle className="h-4 w-4 text-red-600" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleSuspend(subscriber.id)}
                                className="text-amber-600 hover:text-amber-700"
                                disabled={loading}
                              >
                                <Clock className="h-4 w-4 text-amber-600" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => { /* TODO: Open edit modal */}}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </TabsContent>

            {/* Validés */}
            <TabsContent value="validated">
              {loading ? (
                <div className="flex justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
                </div>
              ) : subscribers?.filter(s => s.status === "ACTIVE").length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  Aucun abonné validé
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Nom
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Organisation
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Plan
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Statut
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date inscription
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {subscribers?.filter(s => s.status === "ACTIVE").map((subscriber) => (
                        <tr key={subscriber.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="font-medium text-gray-900">
                              {subscriber.firstName} {subscriber.lastName}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-gray-600">
                              {subscriber.email}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            {subscriber.organization || "-"}
                          </td>
                          <td className="px-6 py-4">
                            <Badge variant="outline">{subscriber.subscription?.nameFr || "-"}</Badge>
                          </td>
                          <td className="px-6 py-4">
                            {getStatusBadge(subscriber.status)}
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-600">
                              {new Date(subscriber.createdAt).toLocaleDateString("fr-FR")}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => { /* TODO: Open details modal */}}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleSuspend(subscriber.id)}
                                className="text-amber-600 hover:text-amber-700"
                              >
                                <Clock className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => { /* TODO: Open edit modal */}}
                              >
                                <Edit className="h-4 w-4 text-gray-600" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDelete(subscriber.id, `${subscriber.firstName} ${subscriber.lastName}`)}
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
            </TabsContent>

            {/* Rejetés */}
            <TabsContent value="rejected">
              {loading ? (
                <div className="flex justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
                </div>
              ) : subscribers?.filter(s => s.status === "REJECTED").length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  Aucun abonné rejeté
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Nom
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Organisation
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Plan
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Statut
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date inscription
                        </th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {subscribers?.filter(s => s.status === "REJECTED").map((subscriber) => (
                        <tr key={subscriber.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="font-medium text-gray-900">
                              {subscriber.firstName} {subscriber.lastName}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {subscriber.email}
                          </td>
                          <td className="px-6 py-4">
                            {subscriber.organization || "-"}
                          </td>
                          <td className="px-6 py-4">
                            <Badge variant="outline">{subscriber.subscription?.nameFr || "-"}</Badge>
                          </td>
                          <td className="px-6 py-4">
                            {getStatusBadge(subscriber.status)}
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-600">
                              {new Date(subscriber.createdAt).toLocaleDateString("fr-FR")}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleActivate(subscriber.id)}
                                className="text-green-600 hover:text-green-700"
                              >
                                <span className="sr-only">Réactiver</span>
                                <CheckCircle className="h-4 w-4 text-emerald-600" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDelete(subscriber.id, `${subscriber.firstName} ${subscriber.lastName}`)}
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
            </TabsContent>

            {/* Suspendus */}
            <TabsContent value="suspended">
              {loading ? (
                <div className="flex justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
                </div>
              ) : subscribers?.filter(s => s.status === "SUSPENDED").length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  Aucun abonné suspendu
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Nom
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Organisation
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Plan
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Statut
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date inscription
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {subscribers?.filter(s => s.status === "SUSPENDED").map((subscriber) => (
                        <tr key={subscriber.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="font-medium text-gray-900">
                              {subscriber.firstName} {subscriber.lastName}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {subscriber.email}
                          </td>
                          <td className="px-6 py-4">
                            {subscriber.organization || "-"}
                          </td>
                          <td className="px-6 py-4">
                            <Badge variant="outline">{subscriber.subscription?.nameFr || "-"}</Badge>
                          </td>
                          <td className="px-6 py-4">
                            {getStatusBadge(subscriber.status)}
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-600">
                              {new Date(subscriber.createdAt).toLocaleDateString("fr-FR")}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleActivate(subscriber.id)}
                                className="text-green-600 hover:text-green-700"
                                disabled={loading}
                              >
                                <span className="sr-only">Réactiver</span>
                                <CheckCircle className="h-4 w-4 text-emerald-600" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => { /* TODO: Open edit modal */}}
                                >
                                <Edit className="h-4 w-4 text-gray-600" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDelete(subscriber.id, `${subscriber.firstName} ${subscriber.lastName}`)}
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
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
