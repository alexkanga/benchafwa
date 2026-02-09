"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, GripVertical, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useSettingsSlides, useSettingsHomeSections, HomeSlide, HomeSectionItem } from "@/hooks/use-api";
import { useToast } from "@/hooks/use-toast";

export default function SettingsHomePage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("slides");
  const [slideDialogOpen, setSlideDialogOpen] = useState(false);
  const [sectionDialogOpen, setSectionDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{ type: string; id: number } | null>(null);

  // API hooks
  const { slides, loading: slidesLoading, createSlide, updateSlide, deleteSlide } = useSettingsSlides();
  const { items: firstSection, loading: firstSectionLoading, createHomeSectionItem: createFirstItem, updateHomeSectionItem: updateFirstItem, deleteHomeSectionItem: deleteFirstItem } = useSettingsHomeSections("first");
  const { items: secondSection, loading: secondSectionLoading, createHomeSectionItem: createSecondItem, updateHomeSectionItem: updateSecondItem, deleteHomeSectionItem: deleteSecondItem } = useSettingsHomeSections("second");

  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState({
    image: "",
    imageEn: "",
    title: "",
    titleEn: "",
    description: "",
    descriptionEn: "",
    link: "",
    type: "card",
    active: true,
  });

  const [errors, setErrors] = useState({
    title: "",
    titleEn: "",
    description: "",
    descriptionEn: "",
    link: "",
  });

  const handleOpenSlideDialog = (slide?: HomeSlide) => {
    if (slide) {
      setEditingItem({ type: "slide", data: slide });
      setFormData({
        image: slide.image,
        imageEn: slide.imageEn || "",
        title: slide.titleFr,
        titleEn: slide.titleEn,
        description: slide.descriptionFr,
        descriptionEn: slide.descriptionEn,
        link: "",
        type: "card",
        active: slide.active,
      });
    } else {
      setEditingItem({ type: "slide", data: null });
      setFormData({
        image: "",
        imageEn: "",
        title: "",
        titleEn: "",
        description: "",
        descriptionEn: "",
        link: "",
        type: "card",
        active: true,
      });
    }
    setErrors({ title: "", titleEn: "", description: "", descriptionEn: "", link: "" });
    setSlideDialogOpen(true);
  };

  const handleOpenSectionDialog = (sectionType: "first" | "second", section?: HomeSectionItem) => {
    if (section) {
      setEditingItem({ type: sectionType, data: section });
      setFormData({
        image: section.image || "",
        imageEn: section.imageEn || "",
        title: section.titleFr,
        titleEn: section.titleEn,
        description: section.descriptionFr,
        descriptionEn: section.descriptionEn,
        link: section.link || "",
        type: section.type.toLowerCase() as "card" | "video",
        active: section.active,
      });
    } else {
      setEditingItem({ type: sectionType, data: null });
      setFormData({
        image: "",
        imageEn: "",
        title: "",
        titleEn: "",
        description: "",
        descriptionEn: "",
        link: "",
        type: sectionType === "second" ? "video" : "card",
        active: true,
      });
    }
    setErrors({ title: "", titleEn: "", description: "", descriptionEn: "", link: "" });
    setSectionDialogOpen(true);
  };

  const handleCloseDialogs = () => {
    setSlideDialogOpen(false);
    setSectionDialogOpen(false);
    setEditingItem(null);
    setFormData({
      image: "",
      imageEn: "",
      title: "",
      titleEn: "",
      description: "",
      descriptionEn: "",
      link: "",
      type: "card",
      active: true,
    });
    setErrors({ title: "", titleEn: "", description: "", descriptionEn: "", link: "" });
  };

  const validateForm = (type: string) => {
    const newErrors: typeof errors = {
      title: "",
      titleEn: "",
      description: "",
      descriptionEn: "",
      link: "",
    };

    if (!formData.title.trim()) newErrors.title = "Le titre est requis";
    if (!formData.titleEn.trim()) newErrors.titleEn = "Le titre en anglais est requis";
    if (!formData.description.trim()) newErrors.description = "La description est requise";
    if (!formData.descriptionEn.trim()) newErrors.descriptionEn = "La description en anglais est requise";

    if (type === "video" && !formData.link.trim()) {
      newErrors.link = "Le lien est requis pour une vidéo";
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error);
  };

  const handleSubmitSlide = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm("card")) return;

    const slideData = {
      image: formData.image,
      imageEn: formData.imageEn || undefined,
      titleFr: formData.title,
      titleEn: formData.titleEn,
      descriptionFr: formData.description,
      descriptionEn: formData.descriptionEn,
      active: formData.active,
    };

    try {
      if (editingItem?.data) {
        await updateSlide(editingItem.data.id, slideData);
        toast({
          title: "Slide modifiée",
          description: "La slide a été mise à jour avec succès.",
        });
      } else {
        await createSlide(slideData);
        toast({
          title: "Slide ajoutée",
          description: "La nouvelle slide a été créée avec succès.",
        });
      }
      handleCloseDialogs();
    } catch (error) {
      toast({
        title: "Erreur",
        description: editingItem?.data ? "Erreur lors de la modification de la slide." : "Erreur lors de l'ajout de la slide.",
        variant: "destructive",
      });
    }
  };

  const handleSubmitSection = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm(formData.type)) return;

    const sectionData = {
      section: editingItem?.type === "first" ? "first" : "second",
      image: formData.image || undefined,
      imageEn: formData.imageEn || undefined,
      titleFr: formData.title,
      titleEn: formData.titleEn,
      descriptionFr: formData.description,
      descriptionEn: formData.descriptionEn,
      link: formData.link || undefined,
      type: formData.type.toUpperCase() as "CARD" | "VIDEO",
      active: formData.active,
    };

    try {
      if (editingItem?.type === "first") {
        if (editingItem?.data) {
          await updateFirstItem(editingItem.data.id, sectionData);
          toast({
            title: "Élément modifié",
            description: "L'élément a été mis à jour avec succès.",
          });
        } else {
          await createFirstItem(sectionData);
          toast({
            title: "Élément ajouté",
            description: "Le nouvel élément a été créé avec succès.",
          });
        }
      } else if (editingItem?.type === "second") {
        if (editingItem?.data) {
          await updateSecondItem(editingItem.data.id, sectionData);
          toast({
            title: "Élément modifié",
            description: "L'élément a été mis à jour avec succès.",
          });
        } else {
          await createSecondItem(sectionData);
          toast({
            title: "Élément ajouté",
            description: "Le nouvel élément a été créé avec succès.",
          });
        }
      }
      handleCloseDialogs();
    } catch (error) {
      toast({
        title: "Erreur",
        description: editingItem?.data ? "Erreur lors de la modification de l'élément." : "Erreur lors de l'ajout de l'élément.",
        variant: "destructive",
      });
    }
  };

  const handleToggleActive = async (id: number, type: "slides" | "firstSection" | "secondSection") => {
    try {
      if (type === "slides") {
        const slide = slides?.find(s => s.id === id);
        if (slide) {
          await updateSlide(id, { active: !slide.active });
          toast({
            title: slide.active ? "Slide désactivée" : "Slide activée",
            description: "Le statut de la slide a été mis à jour.",
          });
        }
      } else if (type === "firstSection") {
        const item = firstSection?.find(i => i.id === id);
        if (item) {
          await updateFirstItem(id, { active: !item.active });
          toast({
            title: item.active ? "Élément désactivé" : "Élément activé",
            description: "Le statut de l'élément a été mis à jour.",
          });
        }
      } else if (type === "secondSection") {
        const item = secondSection?.find(i => i.id === id);
        if (item) {
          await updateSecondItem(id, { active: !item.active });
          toast({
            title: item.active ? "Élément désactivé" : "Élément activé",
            description: "Le statut de l'élément a été mis à jour.",
          });
        }
      }
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Erreur lors de la mise à jour du statut.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = (type: string, id: number) => {
    setItemToDelete({ type, id });
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;

    try {
      switch (itemToDelete.type) {
        case "slides":
          await deleteSlide(itemToDelete.id);
          toast({
            title: "Slide supprimée",
            description: "La slide a été supprimée avec succès.",
          });
          break;
        case "firstSection":
          await deleteFirstItem(itemToDelete.id);
          toast({
            title: "Élément supprimé",
            description: "L'élément a été supprimé avec succès.",
          });
          break;
        case "secondSection":
          await deleteSecondItem(itemToDelete.id);
          toast({
            title: "Élément supprimé",
            description: "L'élément a été supprimé avec succès.",
          });
          break;
      }
      setDeleteDialogOpen(false);
      setItemToDelete(null);
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Erreur lors de la suppression.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Paramètres de la page d'accueil</h1>
        <p className="text-sm text-gray-500 mt-1">Configurez les éléments visibles sur la page d'accueil du site public</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="slides" className="data-[state=active]:bg-[#2D338F] data-[state=active]:text-white">
            Liste des slides
          </TabsTrigger>
          <TabsTrigger value="first" className="data-[state=active]:bg-[#2D338F] data-[state=active]:text-white">
            Première section
          </TabsTrigger>
          <TabsTrigger value="second" className="data-[state=active]:bg-[#2D338F] data-[state=active]:text-white">
            Seconde section
          </TabsTrigger>
        </TabsList>

        <TabsContent value="slides" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Slides ({slides?.length || 0})</CardTitle>
                <Button onClick={() => handleOpenSlideDialog()} className="bg-[#2D338F] hover:bg-[#3d47a8]">
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter une slide
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {slidesLoading ? (
                <div className="flex items-center justify-center py-8 text-gray-500">Chargement...</div>
              ) : !slides || slides.length === 0 ? (
                <div className="flex items-center justify-center py-8 text-gray-500">Aucune slide trouvée</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-10"></TableHead>
                      <TableHead>Image</TableHead>
                      <TableHead>Image EN</TableHead>
                      <TableHead>Titre</TableHead>
                      <TableHead>Titre EN</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Description EN</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {slides.map((slide) => (
                      <TableRow key={slide.id}>
                        <TableCell>
                          <GripVertical className="h-5 w-5 text-gray-400 cursor-move" />
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">{slide.image}</TableCell>
                        <TableCell className="text-sm text-gray-500">{slide.imageEn || "-"}</TableCell>
                        <TableCell className="max-w-xs truncate">{slide.titleFr}</TableCell>
                        <TableCell className="max-w-xs truncate">{slide.titleEn}</TableCell>
                        <TableCell className="max-w-xs truncate text-gray-500">{slide.descriptionFr}</TableCell>
                        <TableCell className="max-w-xs truncate text-gray-500">{slide.descriptionEn}</TableCell>
                        <TableCell>
                          <Badge variant={slide.active ? "default" : "secondary"} className={slide.active ? "bg-[#039A5A]" : ""}>
                            {slide.active ? "Actif" : "Inactif"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleToggleActive(slide.id, "slides")}
                            >
                              {slide.active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleOpenSlideDialog(slide)}>
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete("slides", slide.id)}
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

        <TabsContent value="first" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Cartes ({firstSection?.length || 0})</CardTitle>
                <Button onClick={() => handleOpenSectionDialog("first")} className="bg-[#2D338F] hover:bg-[#3d47a8]">
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {firstSectionLoading ? (
                <div className="flex items-center justify-center py-8 text-gray-500">Chargement...</div>
              ) : !firstSection || firstSection.length === 0 ? (
                <div className="flex items-center justify-center py-8 text-gray-500">Aucune carte trouvée</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-10"></TableHead>
                      <TableHead>Image</TableHead>
                      <TableHead>Image EN</TableHead>
                      <TableHead>Titre</TableHead>
                      <TableHead>Titre EN</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Description EN</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {firstSection.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <GripVertical className="h-5 w-5 text-gray-400 cursor-move" />
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">{item.image || "-"}</TableCell>
                        <TableCell className="text-sm text-gray-500">{item.imageEn || "-"}</TableCell>
                        <TableCell className="max-w-xs truncate">{item.titleFr}</TableCell>
                        <TableCell className="max-w-xs truncate">{item.titleEn}</TableCell>
                        <TableCell className="max-w-xs truncate text-gray-500">{item.descriptionFr}</TableCell>
                        <TableCell className="max-w-xs truncate text-gray-500">{item.descriptionEn}</TableCell>
                        <TableCell>
                          <Badge variant={item.active ? "default" : "secondary"} className={item.active ? "bg-[#039A5A]" : ""}>
                            {item.active ? "Actif" : "Inactif"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleToggleActive(item.id, "firstSection")}
                            >
                              {item.active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleOpenSectionDialog("first", item)}>
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete("firstSection", item.id)}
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

        <TabsContent value="second" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Éléments ({secondSection?.length || 0})</CardTitle>
                <Button onClick={() => handleOpenSectionDialog("second")} className="bg-[#2D338F] hover:bg-[#3d47a8]">
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {secondSectionLoading ? (
                <div className="flex items-center justify-center py-8 text-gray-500">Chargement...</div>
              ) : !secondSection || secondSection.length === 0 ? (
                <div className="flex items-center justify-center py-8 text-gray-500">Aucun élément trouvé</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-10"></TableHead>
                      <TableHead>Titre</TableHead>
                      <TableHead>Titre EN</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Description EN</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Lien</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {secondSection.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <GripVertical className="h-5 w-5 text-gray-400 cursor-move" />
                        </TableCell>
                        <TableCell className="max-w-xs truncate">{item.titleFr}</TableCell>
                        <TableCell className="max-w-xs truncate">{item.titleEn}</TableCell>
                        <TableCell className="max-w-xs truncate text-gray-500">{item.descriptionFr}</TableCell>
                        <TableCell className="max-w-xs truncate text-gray-500">{item.descriptionEn}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.type === "CARD" ? "Carte" : item.type === "VIDEO" ? "Vidéo" : item.type}</Badge>
                        </TableCell>
                        <TableCell className="text-sm text-gray-500 max-w-xs truncate">{item.link || "-"}</TableCell>
                        <TableCell>
                          <Badge variant={item.active ? "default" : "secondary"} className={item.active ? "bg-[#039A5A]" : ""}>
                            {item.active ? "Actif" : "Inactif"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleToggleActive(item.id, "secondSection")}
                            >
                              {item.active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleOpenSectionDialog("second", item)}>
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete("secondSection", item.id)}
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
      </Tabs>

      <Dialog open={slideDialogOpen} onOpenChange={setSlideDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{editingItem?.data ? "Modifier la slide" : "Ajouter une slide"}</DialogTitle>
            <DialogDescription>
              Configurez les images et textes pour la slide du carrousel principal.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitSlide}>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="image">Image FR</Label>
                  <Input id="image" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} placeholder="/path/to/image.jpg" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imageEn">Image EN</Label>
                  <Input id="imageEn" value={formData.imageEn} onChange={(e) => setFormData({ ...formData, imageEn: e.target.value })} placeholder="/path/to/image-en.jpg" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">Titre <span className="text-red-500">*</span></Label>
                <Input id="title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Titre de la slide" />
                {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="titleEn">Titre en anglais <span className="text-red-500">*</span></Label>
                <Input id="titleEn" value={formData.titleEn} onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })} placeholder="Slide title" />
                {errors.titleEn && <p className="text-sm text-red-500">{errors.titleEn}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description <span className="text-red-500">*</span></Label>
                <Textarea id="description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Description de la slide" rows={3} />
                {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="descriptionEn">Description en anglais <span className="text-red-500">*</span></Label>
                <Textarea id="descriptionEn" value={formData.descriptionEn} onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })} placeholder="Slide description" rows={3} />
                {errors.descriptionEn && <p className="text-sm text-red-500">{errors.descriptionEn}</p>}
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="active" checked={formData.active} onCheckedChange={(checked) => setFormData({ ...formData, active: checked })} />
                <Label htmlFor="active">Actif</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleCloseDialogs}>
                Fermer
              </Button>
              <Button type="submit" className="bg-[#2D338F] hover:bg-[#3d47a8]">
                Valider
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={sectionDialogOpen} onOpenChange={setSectionDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{editingItem?.data ? "Modifier l'élément" : "Ajouter un élément"}</DialogTitle>
            <DialogDescription>
              {editingItem?.type === "second" ? "Configurez les éléments de la section vidéo." : "Configurez les cartes de la première section."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitSection}>
            <div className="space-y-4 py-4">
              {editingItem?.type === "first" && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="image">Image FR</Label>
                    <Input id="image" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} placeholder="/path/to/image.jpg" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="imageEn">Image EN</Label>
                    <Input id="imageEn" value={formData.imageEn} onChange={(e) => setFormData({ ...formData, imageEn: e.target.value })} placeholder="/path/to/image-en.jpg" />
                  </div>
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="title">Titre <span className="text-red-500">*</span></Label>
                <Input id="title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Titre" />
                {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="titleEn">Titre en anglais <span className="text-red-500">*</span></Label>
                <Input id="titleEn" value={formData.titleEn} onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })} placeholder="Title" />
                {errors.titleEn && <p className="text-sm text-red-500">{errors.titleEn}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description <span className="text-red-500">*</span></Label>
                <Textarea id="description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Description" rows={3} />
                {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="descriptionEn">Description en anglais <span className="text-red-500">*</span></Label>
                <Textarea id="descriptionEn" value={formData.descriptionEn} onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })} placeholder="Description" rows={3} />
                {errors.descriptionEn && <p className="text-sm text-red-500">{errors.descriptionEn}</p>}
              </div>
              {editingItem?.type === "second" && (
                <div className="space-y-2">
                  <Label htmlFor="link">Lien (URL vidéo) <span className="text-red-500">*</span></Label>
                  <Input id="link" value={formData.link} onChange={(e) => setFormData({ ...formData, link: e.target.value })} placeholder="https://www.youtube.com/embed/..." />
                  {errors.link && <p className="text-sm text-red-500">{errors.link}</p>}
                </div>
              )}
              <div className="flex items-center space-x-2">
                <Switch id="active" checked={formData.active} onCheckedChange={(checked) => setFormData({ ...formData, active: checked })} />
                <Label htmlFor="active">Actif</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleCloseDialogs}>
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
              Êtes-vous sûr de vouloir supprimer cet élément ? Cette action est irréversible.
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
