"use client";

import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useOperatorCategories, type OperatorCategory } from "@/hooks/use-api";
import { toast } from "@/hooks/use-toast";

export default function OperatorCategoriesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const { categories, loading, createCategory, updateCategory, deleteCategory } = useOperatorCategories(searchTerm);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<OperatorCategory | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<OperatorCategory | null>(null);

  const [formData, setFormData] = useState({
    nameFr: "",
    nameEn: "",
  });

  const [errors, setErrors] = useState({
    nameFr: "",
    nameEn: "",
  });

  const handleOpenDialog = (category?: OperatorCategory) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        nameFr: category.nameFr,
        nameEn: category.nameEn,
      });
    } else {
      setEditingCategory(null);
      setFormData({
        nameFr: "",
        nameEn: "",
      });
    }
    setErrors({ nameFr: "", nameEn: "" });
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingCategory(null);
    setFormData({ nameFr: "", nameEn: "" });
    setErrors({ nameFr: "", nameEn: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      nameFr: formData.nameFr.trim() ? "" : "Veuillez renseigner le titre en français",
      nameEn: formData.nameEn.trim() ? "" : "Veuillez renseigner le titre en anglais",
    };

    if (newErrors.nameFr || newErrors.nameEn) {
      setErrors(newErrors);
      return;
    }

    try {
      if (editingCategory) {
        const result = await updateCategory(editingCategory.id, {
          nameFr: formData.nameFr.trim(),
          nameEn: formData.nameEn.trim(),
        });
        if (result) {
          toast({
            title: "Succès",
            description: "Catégorie modifiée avec succès",
          });
          handleCloseDialog();
        }
      } else {
        const result = await createCategory({
          nameFr: formData.nameFr.trim(),
          nameEn: formData.nameEn.trim(),
        });
        if (result) {
          toast({
            title: "Succès",
            description: "Catégorie créée avec succès",
          });
          handleCloseDialog();
        }
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue",
        variant: "destructive",
      });
    }
  };

  const handleDelete = (category: OperatorCategory) => {
    if (category.operators && category.operators.length > 0) {
      alert(`Suppression impossible : catégorie utilisée par ${category.operators.length} opérateur(s).`);
      return;
    }
    setCategoryToDelete(category);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (categoryToDelete) {
      try {
        const result = await deleteCategory(categoryToDelete.id);
        if (result) {
          toast({
            title: "Succès",
            description: "Catégorie supprimée avec succès",
          });
          setDeleteDialogOpen(false);
          setCategoryToDelete(null);
        }
      } catch (error) {
        toast({
          title: "Erreur",
          description: "Une erreur est survenue lors de la suppression",
          variant: "destructive",
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Liste des catégories des opérateurs</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez les catégories utilisées pour classifier les opérateurs</p>
        </div>
        <Button onClick={() => handleOpenDialog()} className="bg-[#2D338F] hover:bg-[#3d47a8]">
          <Plus className="w-4 h-4 mr-2" />
          Ajouter une catégorie
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Catégories ({categories?.length || 0})</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
            </div>
          ) : !categories || categories.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              {searchTerm ? "Aucun résultat trouvé" : "Aucune donnée"}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Opérateurs</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{category.nameFr}</div>
                        <div className="text-sm text-gray-500">{category.nameEn}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-[#039A5A] text-white hover:bg-[#04b669]">
                        {category.operators?.length || 0}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenDialog(category)}
                          className="h-8 w-8 text-gray-600 hover:text-gray-900"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(category)}
                          className="h-8 w-8 text-red-600 hover:text-red-900"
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

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingCategory ? "Modifier la catégorie" : "Ajouter une catégorie"}
            </DialogTitle>
            <DialogDescription>
              {editingCategory ? "Modifiez les informations de la catégorie d'opérateur." : "Créez une nouvelle catégorie d'opérateur."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="nameFr">
                  Titre <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nameFr"
                  value={formData.nameFr}
                  onChange={(e) => setFormData({ ...formData, nameFr: e.target.value })}
                  placeholder="Ex: Société d'eau"
                />
                {errors.nameFr && <p className="text-sm text-red-500">{errors.nameFr}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="nameEn">
                  Titre en anglais <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nameEn"
                  value={formData.nameEn}
                  onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                  placeholder="Ex: Water Company"
                />
                {errors.nameEn && <p className="text-sm text-red-500">{errors.nameEn}</p>}
              </div>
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
              Êtes-vous sûr de vouloir supprimer la catégorie "{categoryToDelete?.nameFr}" ? Cette action est irréversible.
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
