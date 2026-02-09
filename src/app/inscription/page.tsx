'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowRight, User, Building, CreditCard, Lock } from 'lucide-react';

interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
  recommended?: boolean;
}

const plans: Plan[] = [
  {
    id: 'bronze',
    name: 'BRONZE',
    price: 50,
    features: [
      'Accès aux indicateurs publics',
      '5 opérateurs en benchmark',
      'Support email standard',
      'Rapports PDF basiques'
    ]
  },
  {
    id: 'silver',
    name: 'SILVER',
    price: 75,
    features: [
      'Tous les indicateurs Silver',
      '15 opérateurs en benchmark',
      'Export PDF basique',
      'Support email prioritaire',
      'Alertes automatiques'
    ],
    recommended: true
  },
  {
    id: 'gold',
    name: 'GOLD',
    price: 100,
    features: [
      'Accès complet à tous les indicateurs',
      'Opérateurs illimités',
      'Export complet (PDF, Excel)',
      'Support dédié 24/7',
      'Analyses personnalisées',
      'API accès'
    ]
  }
];

export default function InscriptionPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    // Étape 1: Informations personnelles
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    
    // Étape 2: Organisation
    organization: '',
    position: '',
    organizationType: '',
    website: '',
    
    // Étape 3: Plan
    plan: ''
  });

  const totalSteps = 3;

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
    setFormData({ ...formData, plan: planId });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation de soumission
    alert('Inscription réussie! Vous serez redirigé vers le paiement.');
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold lg:text-5xl">Devenir membre</h1>
          <p className="text-xl text-blue-100">
            Rejoignez la communauté AFWA et accédez aux outils de benchmarking les plus avancés
          </p>
        </div>
      </section>

      <div className="container mx-auto flex-grow px-4 py-12">
        <div className="mx-auto max-w-4xl">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex flex-1 items-center">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full font-bold ${
                    currentStep >= step
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`flex-1 h-1 ${
                      currentStep > step ? 'bg-blue-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Étape {currentStep} sur {totalSteps}</span>
              {currentStep < totalSteps && (
                <span>{currentStep === 1 ? 'Informations personnelles' : currentStep === 2 ? 'Organisation' : 'Choix du plan'}</span>
              )}
            </div>
          </div>

          {/* Formulaire Wizard */}
          <Card className="border-0 shadow-xl">
            <CardContent className="p-8">
              {currentStep === 1 && (
                /* Étape 1: Informations personnelles */
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 border-b border-gray-200 pb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                      <User className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Informations personnelles</h2>
                      <p className="text-gray-500">Remplissez vos coordonnées pour créer votre compte</p>
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">Prénom *</label>
                      <Input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        placeholder="Votre prénom"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">Nom *</label>
                      <Input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        placeholder="Votre nom"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">Email *</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="votre@email.com"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">Téléphone</label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+225 07 00 00 00"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">Mot de passe *</label>
                      <Input
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder="Mot de passe"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">Confirmer mot de passe *</label>
                      <Input
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        placeholder="Confirmer le mot de passe"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={nextStep} className="flex items-center space-x-2">
                      Suivant
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                /* Étape 2: Organisation */
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 border-b border-gray-200 pb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                      <Building className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Informations organisation</h2>
                      <p className="text-gray-500">Détails sur votre entreprise ou organisation</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">Nom de l'organisation</label>
                      <Input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Nom de votre entreprise"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">Votre position</label>
                      <Input
                        type="text"
                        value={formData.position}
                        onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                        placeholder="Ex: Directeur technique"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">Type d'organisation</label>
                      <select
                        value={formData.organizationType}
                        onChange={(e) => setFormData({ ...formData, organizationType: e.target.value })}
                        className="w-full rounded border border-gray-300 px-3 py-2"
                      >
                        <option value="">Sélectionner...</option>
                        <option value="operator">Opérateur d'eau</option>
                        <option value="consultant">Cabinet de conseil</option>
                        <option value="institution">Institution de recherche</option>
                        <option value="government">Gouvernement</option>
                        <option value="ngo">ONG</option>
                        <option value="other">Autre</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">Site web</label>
                      <Input
                        type="url"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        placeholder="https://www.votre-site.com"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={prevStep}>
                      Précédent
                    </Button>
                    <Button onClick={nextStep} className="flex items-center space-x-2">
                      Suivant
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                /* Étape 3: Choix du plan */
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 border-b border-gray-200 pb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                      <CreditCard className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Choix de l'abonnement</h2>
                      <p className="text-gray-500">Sélectionnez le plan qui correspond à vos besoins</p>
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-3">
                    {plans.map((plan) => (
                      <Card
                        key={plan.id}
                        className={`cursor-pointer border-2 transition-all hover:shadow-lg ${
                          selectedPlan === plan.id
                            ? 'border-blue-600 shadow-xl'
                            : plan.recommended
                            ? 'border-emerald-400'
                            : 'border-gray-200'
                        }`}
                        onClick={() => handlePlanSelect(plan.id)}
                      >
                        <CardHeader className="text-center pb-4">
                          {plan.recommended && (
                            <Badge className="mx-auto mb-2 bg-emerald-500 text-white">
                              RECOMMANDÉ
                            </Badge>
                          )}
                          <CardTitle className="text-xl font-bold">
                            {plan.name}
                          </CardTitle>
                          <div className="mt-4 flex items-baseline justify-center">
                            <span className="text-4xl font-black">{plan.price}</span>
                            <span className="text-xl text-gray-600">€</span>
                          </div>
                          <div className="mt-1 text-sm text-gray-500">Par mois, sans engagement</div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <ul className="space-y-3">
                            {plan.features.map((feature, index) => (
                              <li key={index} className="flex items-start space-x-2">
                                <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {selectedPlan && (
                    <Card className="border-0 bg-blue-50">
                      <CardContent className="p-6">
                        <h3 className="mb-4 text-xl font-bold text-gray-900">Récapitulatif</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Plan sélectionné:</span>
                            <span className="font-bold text-gray-900">
                              {plans.find(p => p.id === selectedPlan)?.name}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Montant mensuel:</span>
                            <span className="font-bold text-2xl text-blue-600">
                              {plans.find(p => p.id === selectedPlan)?.price}€
                            </span>
                          </div>
                          <div className="flex items-start space-x-2 rounded bg-blue-100 px-4 py-3 text-sm text-blue-900">
                            <Lock className="mt-0.5 h-5 w-5 shrink-0" />
                            <span>
                              Paiement sécurisé via carte bancaire ou virement bancaire. Vous pourrez annuler votre abonnement à tout moment.
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={prevStep}>
                      Précédent
                    </Button>
                    <form onSubmit={handleSubmit}>
                      <Button 
                        type="submit" 
                        disabled={!selectedPlan}
                        className="flex items-center space-x-2 px-8"
                      >
                        Confirmer l'inscription
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </form>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Mentions légales */}
          <Card className="mt-8 border-0 bg-gray-100">
            <CardContent className="p-6 text-center">
              <p className="text-sm text-gray-600">
                En vous inscrivant, vous acceptez nos{' '}
                <Link href="/conditions" className="text-blue-600 underline">
                  conditions d'utilisation
                </Link>
                {' '}et notre{' '}
                <Link href="/confidentialite" className="text-blue-600 underline">
                  politique de confidentialité
                </Link>
                .
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
