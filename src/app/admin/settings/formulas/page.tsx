"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useSettingsFormulas, type SubscriptionFormula } from "@/hooks/use-api";
import { toast } from "@/hooks/use-toast";

export default function FormulasPage() {
  const { formulas, loading, createFormula, updateFormula, deleteFormula } = useSettingsFormulas();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [formulaToDelete, setFormulaToDelete] = useState<SubscriptionFormula | null>(null);
  const [editingFormula, setEditingFormula] = useState<SubscriptionFormula | null>(null);

  const [formData, setFormData] = useState({
    nameFr: "",
    nameEn: "",
    descriptionFr: "",
    descriptionEn: "",
    price: 0,
    visible: true,
    featuresFr: "",
    featuresEn: "",
  });

  const [errors, setErrors] = useState({
    nameFr: "",
    nameEn: "",
    descriptionFr: "",
    descriptionEn: "",
    price: "",
    featuresFr: "",
    featuresEn: "",
  });

  const handleOpenDialog = (formula?: SubscriptionFormula) => {
    if (formula) {
      setEditingFormula(formula);
      setFormData({
        nameFr: formula.nameFr,
        nameEn: formula.nameEn,
        descriptionFr: formula.descriptionFr,
        descriptionEn: formula.descriptionEn,
        price: formula.price,
        visible: formula.visible,
        featuresFr: formula.featuresFr,
        featuresEn: formula.featuresEn,
      });
    } else {
      setEditingFormula(null);
      setFormData({
        nameFr: "",
        nameEn: "",
        descriptionFr: "",
        descriptionEn: "",
        price: 0,
        visible: true,
        featuresFr: "",
        featuresEn: "",
      });
    }
    setErrors({
      nameFr: "",
      nameEn: "",
      descriptionFr: "",
      descriptionEn: "",
      price: "",
      featuresFr: "",
      featuresEn: "",
    });
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingFormula(null);
    setFormData({
      nameFr: "",
      nameEn: "",
      descriptionFr: "",
      descriptionEn: "",
      price: 0,
      visible: true,
      featuresFr: "",
      featuresEn: "",
    });
    setErrors({
      nameFr: "",
      nameEn: "",
      descriptionFr: "",
      descriptionEn: "",
      price: "",
      featuresFr: "",
      featuresEn: "",
    });
  };

  const validateForm = () => {
    const newErrors: typeof errors = {
      nameFr: "",
      nameEn: "",
      descriptionFr: "",
      descriptionEn: "",
      price: "",
      featuresFr: "",
      featuresEn: "",
    };

    if (!formData.nameFr.trim()) newErrors.nameFr = "Le titre est requis";
    if (!formData.nameEn.trim()) newErrors.nameEn = "Le titre en anglais est requis";
    if (!formData.descriptionFr.trim()) newErrors.descriptionFr = "La description est requise";
    if (!formData.descriptionEn.trim()) newErrors.descriptionEn = "La description en anglais est requise";
    if (formData.price <= 0) newErrors.price = "Le prix doit être supérieur à 0";
    if (!formData.featuresFr.trim()) newErrors.featuresFr = "Les fonctionnalités sont requises";
    if (!formData.featuresEn.trim()) newErrors.featuresEn = "Les fonctionnalités en anglais sont requises";

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      if (editingFormula) {
        const result = await updateFormula(editingFormula.id, {
          nameFr: formData.nameFr.trim(),
          nameEn: formData.nameEn.trim(),
          descriptionFr: formData.descriptionFr.trim(),
          descriptionEn: formData.descriptionEn.trim(),
          price: formData.price,
          visible: formData.visible,
          featuresFr: formData.featuresFr.trim(),
          featuresEn: formData.featuresEn.trim(),
        });
        if (result) {
          toast({
            title: "Succès",
            description: "Formule modifiée avec succès",
          });
          handleCloseDialog();
        }
      } else {
        const result = await createFormula({
          nameFr: formData.nameFr.trim(),
          nameEn: formData.nameEn.trim(),
          descriptionFr: formData.descriptionFr.trim(),
          descriptionEn: formData.descriptionEn.trim(),
          price: formData.price,
          visible: formData.visible,
          featuresFr: formData.featuresFr.trim(),
          featuresEn: formData.featuresEn.trim(),
          order: (formulas?.length || 0) + 1,
        });
        if (result) {
          toast({
            title: "Succès",
            description: "Formule créée avec succès",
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

  const handleToggleVisible = async (formula: SubscriptionFormula) => {
    try {
      const result = await updateFormula(formula.id, {
        visible: !formula.visible,
      });
      if (result) {
        toast({
          title: "Succès",
          description: formula.visible ? "Formule masquée" : "Formule visible",
        });
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue",
        variant: "destructive",
      });
    }
  };

  const handleDelete = (formula: SubscriptionFormula) => {
    setFormulaToDelete(formula);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!formulaToDelete) return;

    try {
      const result = await deleteFormula(formulaToDelete.id);
      if (result) {
        toast({
          title: "Succès",
          description: "Formule supprimée avec succès",
        });
        setDeleteDialogOpen(false);
        setFormulaToDelete(null);
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la suppression",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Formules d'abonnement</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez les plans d'abonnement disponibles sur le site public</p>
        </div>
        <Button onClick={() => handleOpenDialog()} className="bg-[#2D338F] hover:bg-[#3d47a8]">
          <Plus className="w-4 h-4 mr-2" />
          Ajouter une formule
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Liste des formules ({formulas?.length || 0})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-[#2D338F]"></div>
            </div>
          ) : !formulas || formulas.length === 0 ? (
            <div className="text-center py-12 text-gray-500">Aucune formule trouvée</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Titre</TableHead>
                  <TableHead>Titre EN</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Description EN</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Visibilité</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {formulas.map((formula) => (
                  <TableRow key={formula.id}>
                    <TableCell className="font-medium">{formula.nameFr}</TableCell>
                    <TableCell>{formula.nameEn}</TableCell>
                    <TableCell>
                      <div
                        className="max-w-xs truncate text-sm text-gray-600"
                        dangerouslySetInnerHTML={{ __html: formula.descriptionFr }}
                      />
                    </TableCell>
                    <TableCell>
                      <div
                        className="max-w-xs truncate text-sm text-gray-600"
                        dangerouslySetInnerHTML={{ __html: formula.descriptionEn }}
                      />
                    </TableCell>
                    <TableCell className="font-semibold">{formula.price} €</TableCell>
                    <TableCell>
                      <Badge variant={formula.visible ? "default" : "secondary"} className={formula.visible ? "bg-[#039A5A]" : ""}>
                        {formula.visible ? "Visible" : "Masquée"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleToggleVisible(formula)}
                          title={formula.visible ? "Masquer" : "Afficher"}
                        >
                          {formula.visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenDialog(formula)}
                          title="Modifier"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(formula)}
                          className="text-red-600 hover:text-red-900"
                          title="Supprimer"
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingFormula ? "Modifier la formule" : "Ajouter une formule"}</DialogTitle>
            <DialogDescription>
              Configurez les détails de la formule d'abonnement.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Titre <span className="text-red-500">*</span></Label>
                  <Input
                    id="title"
                    value={formData.nameFr}
                    onChange={(e) => setFormData({ ...formData, nameFr: e.target.value })}
                    placeholder="Ex: FORMULE BRONZE"
                  />
                  {errors.nameFr && <p className="text-sm text-red-500">{errors.nameFr}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="titleEn">Titre en anglais <span className="text-red-500">*</span></Label>
                  <Input
                    id="titleEn"
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    placeholder="Ex: BRONZE PLAN"
                  />
                  {errors.nameEn && <p className="text-sm text-red-500">{errors.nameEn}</p>}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="description">Description <span className="text-red-500">*</span></Label>
                  <Textarea
                    id="description"
                    value={formData.descriptionFr}
                    onChange={(e) => setFormData({ ...formData, descriptionFr: e.target.value })}
                    placeholder="Utilisez les balises HTML pour le formatage"
                    rows={4}
                  />
                  <p className="text-xs text-gray-500">Utilisez des balises HTML comme &lt;ul&gt;, &lt;li&gt; pour les listes</p>
                  {errors.descriptionFr && <p className="text-sm text-red-500">{errors.descriptionFr}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="descriptionEn">Description en anglais <span className="text-red-500">*</span></Label>
                  <Textarea
                    id="descriptionEn"
                    value={formData.descriptionEn}
                    onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                    placeholder="Use HTML tags for formatting"
                    rows={4}
                  />
                  <p className="text-xs text-gray-500">Use HTML tags like &lt;ul&gt;, &lt;li&gt; for lists</p>
                  {errors.descriptionEn && <p className="text-sm text-red-500">{errors.descriptionEn}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Prix (€) <span className="text-red-500">*</span></Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                  placeholder="50"
                />
                {errors.price && <p className="text-sm text-red-500">{errors.price}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="features">Fonctionnalités (une par ligne) <span className="text-red-500">*</span></Label>
                  <Textarea
                    id="features"
                    value={formData.featuresFr}
                    onChange={(e) => setFormData({ ...formData, featuresFr: e.target.value })}
                    placeholder="Accès aux indicateurs publics&#10;Rapports mensuels&#10;Support par email"
                    rows={4}
                  />
                  {errors.featuresFr && <p className="text-sm text-red-500">{errors.featuresFr}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="featuresEn">Fonctionnalités en anglais (une par ligne) <span className="text-red-500">*</span></Label>
                  <Textarea
                    id="featuresEn"
                    value={formData.featuresEn}
                    onChange={(e) => setFormData({ ...formData, featuresEn: e.target.value })}
                    placeholder="Access to public indicators&#10;Monthly reports&#10;Email support"
                    rows={4}
                  />
                  {errors.featuresEn && <p className="text-sm text-red-500">{errors.featuresEn}</p>}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="visible"
                  checked={formData.visible}
                  onCheckedChange={(checked) => setFormData({ ...formData, visible: checked })}
                />
                <Label htmlFor="visible">Visible sur le site public</Label>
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
              Êtes-vous sûr de vouloir supprimer la formule "{formulaToDelete?.nameFr}" ? Cette action est irréversible.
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
