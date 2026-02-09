"use client";

import { useState } from "react";
import { Search, Check, X, Eye, Edit2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useKPIValues, type KPIValue } from "@/hooks/use-api";
import { toast } from "@/hooks/use-toast";

export default function KpiValuesPage() {
  const [activeTab, setActiveTab] = useState("pending");
  const [showEditableOnly, setShowEditableOnly] = useState(false);
  const [filterOperator, setFilterOperator] = useState("");
  const [filterFamily, setFilterFamily] = useState("");
  const [filterYear, setFilterYear] = useState("");

  const { kpiValues, loading, createKPIValue, updateKPIValue, validateKPIValue, rejectKPIValue } = useKPIValues({
    operatorId: filterOperator || undefined,
    familyId: filterFamily || undefined,
    year: filterYear || undefined,
    status: activeTab === "tocomplete" ? "PENDING" : activeTab,
  });

  const [newValueDialogOpen, setNewValueDialogOpen] = useState(false);
  const [editingKpi, setEditingKpi] = useState<KPIValue | null>(null);
  const [newValue, setNewValue] = useState("");
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [kpiToReject, setKpiToReject] = useState<KPIValue | null>(null);

  const handleResetFilters = () => {
    setFilterOperator("");
    setFilterFamily("");
    setFilterYear("");
  };

  const handleValidate = async (kpi: KPIValue) => {
    const result = await validateKPIValue(kpi.id);
    if (result) {
      toast({
        title: "Succès",
        description: "Donnée validée avec succès",
      });
    }
  };

  const handleRejectOpen = (kpi: KPIValue) => {
    setKpiToReject(kpi);
    setRejectReason("");
    setRejectDialogOpen(true);
  };

  const handleRejectConfirm = async () => {
    if (kpiToReject) {
      const result = await rejectKPIValue(kpiToReject.id, rejectReason);
      if (result) {
        toast({
          title: "Succès",
          description: "Donnée rejetée",
          variant: "destructive",
        });
        setRejectDialogOpen(false);
        setKpiToReject(null);
      }
    }
  };

  const handleNewValue = (kpi: KPIValue) => {
    setEditingKpi(kpi);
    setNewValue(kpi.value?.toString() || "");
    setNewValueDialogOpen(true);
  };

  const handleNewValueSubmit = async () => {
    if (editingKpi && newValue.trim() !== "") {
      const result = await updateKPIValue(editingKpi.id, {
        value: parseFloat(newValue),
      });
      if (result) {
        toast({
          title: "Succès",
          description: "Valeur mise à jour avec succès",
        });
        setNewValueDialogOpen(false);
        setEditingKpi(null);
        setNewValue("");
      }
    }
  };

  const getStatusBadge = (status: KPIValue["status"]) => {
    switch (status) {
      case "PENDING":
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">En attente</Badge>;
      case "VALIDATED":
        return <Badge className="bg-[#039A5A] text-white">Validé</Badge>;
      case "REJECTED":
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-300">Rejeté</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Liste des données</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez et validez les données des indicateurs de performance</p>
        </div>
        <Button variant="outline" onClick={handleResetFilters}>
          <RotateCcw className="w-4 h-4 mr-2" />
          Réinitialiser
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filtres</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Entreprise</Label>
              <Select value={filterOperator} onValueChange={setFilterOperator}>
                <SelectTrigger>
                  <SelectValue placeholder="Tous" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Tous</SelectItem>
                  <SelectItem value="1">SODECI</SelectItem>
                  <SelectItem value="2">ONEE</SelectItem>
                  <SelectItem value="3">ONEP</SelectItem>
                  <SelectItem value="4">SDE</SelectItem>
                  <SelectItem value="5">SONEDE</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Famille d'indicateur</Label>
              <Select value={filterFamily} onValueChange={setFilterFamily}>
                <SelectTrigger>
                  <SelectValue placeholder="Tous" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Tous</SelectItem>
                  <SelectItem value="1">Financier</SelectItem>
                  <SelectItem value="2">Technique</SelectItem>
                  <SelectItem value="3">Commercial</SelectItem>
                  <SelectItem value="4">Qualité de service</SelectItem>
                  <SelectItem value="5">Ressources humaines</SelectItem>
                  <SelectItem value="6">Environnemental</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Année</Label>
              <Select value={filterYear} onValueChange={setFilterYear}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Tous</SelectItem>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="2021">2021</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pending" className="data-[state=active]:bg-[#2D338F] data-[state=active]:text-white">
            Attente de validation ({kpiValues?.filter(v => v.status === "PENDING").length || 0})
          </TabsTrigger>
          <TabsTrigger value="validated" className="data-[state=active]:bg-[#2D338F] data-[state=active]:text-white">
            Données validées ({kpiValues?.filter(v => v.status === "VALIDATED").length || 0})
          </TabsTrigger>
          <TabsTrigger value="tocomplete" className="data-[state=active]:bg-[#2D338F] data-[state=active]:text-white">
            Données à renseigner ({kpiValues?.filter(v => v.status === "PENDING").length || 0})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              {loading ? (
                <div className="flex justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
                </div>
              ) : !kpiValues || kpiValues.filter(v => v.status === "PENDING").length === 0 ? (
                <div className="text-center py-12 text-gray-500">Aucune donnée en attente</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>N°</TableHead>
                      <TableHead>Opérateurs</TableHead>
                      <TableHead>KPI</TableHead>
                      <TableHead>Famille</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Donnée</TableHead>
                      <TableHead>Prog.</TableHead>
                      <TableHead>Cible</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {kpiValues.filter(v => v.status === "PENDING").map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell className="font-medium">{item.operator?.name || "-"}</TableCell>
                        <TableCell>{item.kpi?.nameFr || "-"}</TableCell>
                        <TableCell>{item.kpi?.family?.nameFr || "-"}</TableCell>
                        <TableCell>{item.period}</TableCell>
                        <TableCell>{item.value}</TableCell>
                        <TableCell>
                          <span className={item.progression && item.progression.startsWith("+") ? "text-green-600" : item.progression && item.progression.startsWith("-") ? "text-red-600" : "text-gray-600"}>
                            {item.progression || "-"}
                          </span>
                        </TableCell>
                        <TableCell>{item.target?.toString() || "-"}</TableCell>
                        <TableCell>{getStatusBadge(item.status)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleValidate(item)}
                              className="h-8 w-8 text-green-600 hover:text-green-900"
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRejectOpen(item)}
                              className="h-8 w-8 text-red-600 hover:text-red-900"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-gray-600"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="validated" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Les données ne sont modifiables qu'avant un délai de 3 mois (*)
            </p>
            <div className="flex items-center space-x-2">
              <Label htmlFor="editable-toggle">Modifiable</Label>
              <input
                id="editable-toggle"
                type="checkbox"
                checked={showEditableOnly}
                onChange={(e) => setShowEditableOnly(e.target.checked)}
                className="w-4 h-4 accent-[#2D338F]"
              />
            </div>
          </div>
          <Card>
            <CardContent className="p-0">
              {loading ? (
                <div className="flex justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
                </div>
              ) : !kpiValues || kpiValues.filter(v => v.status === "VALIDATED").length === 0 ? (
                <div className="text-center py-12 text-gray-500">Aucune donnée validée</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>N°</TableHead>
                      <TableHead>Opérateurs</TableHead>
                      <TableHead>KPI</TableHead>
                      <TableHead>Famille</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Donnée</TableHead>
                      <TableHead>Prog.</TableHead>
                      <TableHead>Cible</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Créé le</TableHead>
                      <TableHead>Validé le</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {kpiValues.filter(v => v.status === "VALIDATED").filter(item => {
                      if (!showEditableOnly) return true;
                      const validatedDate = item.validatedAt ? new Date(item.validatedAt) : new Date();
                      const threeMonthsAgo = new Date();
                      threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
                      return validatedDate > threeMonthsAgo;
                    }).map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell className="font-medium">{item.operator?.name || "-"}</TableCell>
                        <TableCell>{item.kpi?.nameFr || "-"}</TableCell>
                        <TableCell>{item.kpi?.family?.nameFr || "-"}</TableCell>
                        <TableCell>{item.period}</TableCell>
                        <TableCell>{item.value}</TableCell>
                        <TableCell>
                          <span className={item.progression && item.progression.startsWith("+") ? "text-green-600" : item.progression && item.progression.startsWith("-") ? "text-red-600" : "text-gray-600"}>
                            {item.progression || "-"}
                          </span>
                        </TableCell>
                        <TableCell>{item.target?.toString() || "-"}</TableCell>
                        <TableCell>{getStatusBadge(item.status)}</TableCell>
                        <TableCell>{new Date(item.createdAt).toLocaleDateString("fr-FR")}</TableCell>
                        <TableCell>{item.validatedAt ? new Date(item.validatedAt).toLocaleDateString("fr-FR") : "-"}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleNewValue(item)}
                              className="h-8 w-8 text-gray-600"
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-gray-600"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tocomplete" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              {loading ? (
                <div className="flex justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
                </div>
              ) : !kpiValues || kpiValues.filter(v => v.status === "PENDING").length === 0 ? (
                <div className="text-center py-12 text-gray-500">Aucune donnée à renseigner</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>N°</TableHead>
                      <TableHead>Opérateurs</TableHead>
                      <TableHead>KPI</TableHead>
                      <TableHead>Famille</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Donnée</TableHead>
                      <TableHead>Prog.</TableHead>
                      <TableHead>Cible</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {kpiValues.filter(v => v.status === "PENDING").map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell className="font-medium">{item.operator?.name || "-"}</TableCell>
                        <TableCell>{item.kpi?.nameFr || "-"}</TableCell>
                        <TableCell>{item.kpi?.family?.nameFr || "-"}</TableCell>
                        <TableCell>{item.period}</TableCell>
                        <TableCell>{item.value || "-"}</TableCell>
                        <TableCell>
                          <span className={item.progression && item.progression.startsWith("+") ? "text-green-600" : item.progression && item.progression.startsWith("-") ? "text-red-600" : "text-gray-600"}>
                            {item.progression || "-"}
                          </span>
                        </TableCell>
                        <TableCell>{item.target?.toString() || "-"}</TableCell>
                        <TableCell>{getStatusBadge(item.status)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleNewValue(item)}
                              className="h-8 w-8 text-blue-600 hover:text-blue-900"
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={newValueDialogOpen} onOpenChange={setNewValueDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Saisir une nouvelle valeur</DialogTitle>
            <DialogDescription>
              Modifiez la valeur de l'indicateur pour {editingKpi?.operator?.name || "l'opérateur"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Nouvelle valeur *</Label>
              <Input
                type="number"
                step="0.01"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                placeholder="Entrez la nouvelle valeur"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewValueDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleNewValueSubmit} className="bg-[#2D338F] hover:bg-[#3d47a8]">
              Valider
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer le rejet</DialogTitle>
            <DialogDescription>
              Indiquez le motif du rejet de cette donnée (optionnel)
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Motif</Label>
              <textarea
                className="w-full min-h-[100px] rounded border border-gray-300 px-3 py-2"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Motif du rejet (optionnel)..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectDialogOpen(false)}>
              Annuler
            </Button>
            <Button variant="destructive" onClick={handleRejectConfirm}>
              Rejeter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
