"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, Globe, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useSettingsLocations, type Continent, type Country } from "@/hooks/use-api";
import { toast } from "@/hooks/use-toast";

export default function LocationsPage() {
  const { data, loading, createContinent, updateContinent, deleteContinent } = useSettingsLocations();
  
  const continents = data?.continents || [];
  const stats = data?.stats || { totalContinents: 0, totalCountries: 0, totalRegions: 0 };

  const [activeTab, setActiveTab] = useState("continents");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{ type: string; id: number; name: string } | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);

  const [formData, setFormData] = useState({
    name: "",
    nameEn: "",
    countries: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    nameEn: "",
    countries: "",
  });

  const handleOpenDialog = (type: string, item?: Continent) => {
    if (item) {
      setEditingItem({ type, data: item });
      setFormData({
        name: item.nameFr,
        nameEn: item.nameEn,
        countries: item.countries?.join(", ") || "",
      });
    } else {
      setEditingItem({ type, data: null });
      setFormData({
        name: "",
        nameEn: "",
        countries: "",
      });
    }
    setErrors({ name: "", nameEn: "", countries: "" });
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingItem(null);
    setFormData({
      name: "",
      nameEn: "",
      countries: "",
    });
    setErrors({ name: "", nameEn: "", countries: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {
      name: "",
      nameEn: "",
      countries: "",
    };

    if (!formData.name.trim()) newErrors.name = "Le nom est requis";
    if (!formData.nameEn.trim()) newErrors.nameEn = "Le nom en anglais est requis";
    if (editingItem?.type === "continent" && !formData.countries.trim()) {
      newErrors.countries = "Les pays sont requis (séparés par virgule)";
    }

    if (Object.values(newErrors).some(error => error)) {
      setErrors(newErrors);
      return;
    }

    try {
      if (editingItem?.data) {
        const result = await updateContinent(editingItem.data.id, {
          nameFr: formData.name.trim(),
          nameEn: formData.nameEn.trim(),
        });
        if (result) {
          toast({
            title: "Succès",
            description: editingItem?.type === "continent" ? "Continent modifié avec succès" : "Pays modifié avec succès",
          });
          handleCloseDialog();
        }
      } else {
        const result = await createContinent({
          nameFr: formData.name.trim(),
          nameEn: formData.nameEn.trim(),
          countries: formData.countries.split(",").map(c => c.trim()).filter(c => c),
        });
        if (result) {
          toast({
            title: "Succès",
            description: editingItem?.type === "continent" ? "Continent créé avec succès" : "Pays créé avec succès",
          });
          handleCloseDialog();
        }
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'enregistrement",
        variant: "destructive",
      });
    }
  };

  const handleDelete = (type: string, id: number, name: string) => {
    setItemToDelete({ type, id, name });
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;

    try {
      const result = await deleteContinent(itemToDelete.id);
      if (result) {
        toast({
          title: "Succès",
          description: `${itemToDelete.type === "continent" ? "Continent" : "Pays"} "${itemToDelete.name}" supprimé avec succès`,
        });
        setDeleteDialogOpen(false);
        setItemToDelete(null);
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la suppression",
        variant: "destructive",
      });
    }
  };

  const totalCountries = continents.reduce((sum, cont) => sum + (cont.countries?.length || 0), 0);
  const totalRegions = continents.reduce((sum, cont) => sum + (cont.regions || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Localisations</h1>
        <p className="text-sm text-gray-500 mt-1">Gérez les continents, pays et régions disponibles sur la plateforme</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Continents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#2D338F]">{stats.totalContinents}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Pays</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#00AEEF]">{totalCountries}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Régions Totales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="text-3xl font-bold text-[#039A5A]">{totalRegions}</div>
              <span className="text-sm text-gray-500">Moyenne: {stats.totalContinents > 0 ? (totalRegions / stats.totalContinents).toFixed(1) : 0} / cont</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="continents" className="data-[state=active]:bg-[#2D338F] data-[state=active]:text-white">
            <Globe className="w-4 h-4 mr-2" />
            Continents
          </TabsTrigger>
          <TabsTrigger value="countries" className="data-[state=active]:bg-[#2D338F] data-[state=active]:text-white">
            <Map className="w-4 h-4 mr-2" />
            Pays
          </TabsTrigger>
        </TabsList>

        <TabsContent value="continents" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Continents ({continents.length})</CardTitle>
                <Button onClick={() => handleOpenDialog("continent")} className="bg-[#2D338F] hover:bg-[#3d47a8]">
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter un continent
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
                </div>
              ) : !continents || continents.length === 0 ? (
                <div className="text-center py-12 text-gray-500">Aucun continent trouvé</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom</TableHead>
                      <TableHead>Nom EN</TableHead>
                      <TableHead>Pays</TableHead>
                      <TableHead>Régions</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {continents.map((continent) => (
                      <TableRow key={continent.id}>
                        <TableCell className="font-medium">{continent.nameFr}</TableCell>
                        <TableCell>{continent.nameEn}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {continent.countries?.slice(0, 3).map((country, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {country}
                              </Badge>
                            ))}
                            {continent.countries && continent.countries.length > 3 && (
                              <Badge variant="secondary" className="text-xs">
                                +{continent.countries.length - 3}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-[#00AEEF]">{continent.regions || 0}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleOpenDialog("continent", continent)}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete("continent", continent.id, continent.nameFr)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="h-4 w-4" />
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

        <TabsContent value="countries" className="space-y-4">
          <div className="mb-4">
            <Input placeholder="Rechercher un pays..." className="w-full md:w-64" />
          </div>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Pays ({totalCountries})</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
                </div>
              ) : totalCountries === 0 ? (
                <div className="text-center py-12 text-gray-500">Aucun pays trouvé</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom</TableHead>
                      <TableHead>Nom EN</TableHead>
                      <TableHead>Continent</TableHead>
                      <TableHead>Régions</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {continents.flatMap((continent) =>
                      continent.countries?.map((country, idx) => (
                        <TableRow key={`${continent.id}-${idx}`}>
                          <TableCell className="font-medium">{country}</TableCell>
                          <TableCell>{country}</TableCell>
                          <TableCell>{continent.nameEn}</TableCell>
                          <TableCell>
                            <Badge className="bg-[#00AEEF]">{continent.regions || 0}</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleOpenDialog("country", continent)}
                              >
                                <Edit2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )) || []
                    )}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingItem?.type === "continent" ? "Modifier le continent" : "Ajouter un continent"}
            </DialogTitle>
            <DialogDescription>
              {editingItem?.type === "continent"
                ? "Configurez les informations du continent."
                : "Configurez les informations du pays."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom <span className="text-red-500">*</span></Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Afrique"
                />
                {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="nameEn">Nom en anglais <span className="text-red-500">*</span></Label>
                <Input
                  id="nameEn"
                  value={formData.nameEn}
                  onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                  placeholder="Ex: Africa"
                />
                {errors.nameEn && <p className="text-sm text-red-500">{errors.nameEn}</p>}
              </div>
              {editingItem?.type === "continent" && (
                <div className="space-y-2">
                  <Label htmlFor="countries">Pays (séparés par virgule) <span className="text-red-500">*</span></Label>
                  <Textarea
                    id="countries"
                    value={formData.countries}
                    onChange={(e) => setFormData({ ...formData, countries: e.target.value })}
                    placeholder="Côte d'Ivoire, Sénégal, Maroc, Tunisie..."
                    rows={4}
                  />
                  <p className="text-xs text-gray-500">Entrez les pays séparés par des virgules</p>
                  {errors.countries && <p className="text-sm text-red-500">{errors.countries}</p>}
                </div>
              )}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleCloseDialog}>
                Fermer
              </Button>
              <Button type="submit" className="bg-[#2D338F] hover:bg-[#3d47a8]">
                Valider
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer "{itemToDelete?.name}" ? Cette action est irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Annuler
            </Button>
            <Button type="button" variant="destructive" onClick={confirmDelete}>
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
