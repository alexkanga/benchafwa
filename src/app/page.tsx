'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  Users,
  Lock,
  ArrowRight,
  Check
} from 'lucide-react';

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  background?: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: 'INDICATEUR DE PERFORMANCE, ANALYSE EN TEMPS REELLE, BENCHMARKING',
    subtitle: 'La première plateforme de communication et d\'échange de données entre le grand public et les professionnels du milieu de l\'eau.'
  },
  {
    id: 2,
    title: 'OPTIMISEZ VOS PERFORMANCE AVEC DES DONNÉES PRÉCISES',
    subtitle: 'Accédez à des indicateurs clés pour piloter vos décisions stratégiques et améliorer votre efficacité opérationnelle.'
  },
  {
    id: 3,
    title: 'BENCHMARKING MULTI-OPÉRATEURS POUR L\'EXCELLENCE',
    subtitle: 'Comparez vos performances avec les meilleurs acteurs du secteur et identifiez les axes d\'amélioration.'
  }
];

const valueCards = [
  {
    icon: BarChart3,
    title: 'Analyse en temps réel',
    description: 'Découverte et visualisation des données avec des algorithmes d\'analyse puissants pour des insights immédiats.',
    color: 'bg-blue-50'
  },
  {
    icon: TrendingUp,
    title: 'Indicateurs de performance',
    description: 'Mise en avant d\'indicateurs clés pour la prise de décision et une interprétation précise des données.',
    color: 'bg-green-50'
  },
  {
    icon: Users,
    title: 'Benchmarking',
    description: 'Comparez-vous aux "concurrents" et aux meilleurs du secteur pour identifier vos points d\'amélioration.',
    color: 'bg-purple-50'
  }
];

const teaserIndicators = [
  {
    id: 1,
    title: 'Taux de recouvrement',
    isRestricted: true,
    period: 'Mensuel'
  },
  {
    id: 2,
    title: 'Performance du réseau',
    isRestricted: false,
    period: 'Annuelle'
  },
  {
    id: 3,
    title: 'Taux de couverture',
    isRestricted: true,
    period: 'Mensuel'
  }
];

const pricingPlans = [
  {
    name: 'BRONZE',
    price: '50',
    features: [
      'Accès aux indicateurs publics',
      '5 opérateurs en benchmark',
      'Support email standard'
    ],
    highlighted: false
  },
  {
    name: 'SILVER',
    price: '75',
    features: [
      'Tous les indicateurs Silver',
      '15 opérateurs en benchmark',
      'Export PDF basique',
      'Support email prioritaire'
    ],
    highlighted: true
  },
  {
    name: 'GOLD',
    price: '100',
    features: [
      'Accès complet à tous les indicateurs',
      'Opérateurs illimités',
      'Export complet (PDF, Excel)',
      'Support dédié 24/7',
      'Analyses personnalisées'
    ],
    highlighted: false
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [lang, setLang] = useState('Français');

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      {/* Hero Section - Slider */}
      <section className="relative h-[600px] overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-black/20" />
        
        <div className="relative z-10 flex h-full items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="mb-6 text-4xl font-black uppercase leading-tight text-white lg:text-5xl xl:text-6xl">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-gray-300 lg:text-xl">
              {heroSlides[currentSlide].subtitle}
            </p>
            
            {/* Slider Controls */}
            <div className="mt-8 flex items-center justify-center space-x-4">
              <button
                onClick={prevSlide}
                className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                aria-label="Slide précédent"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="flex space-x-2">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 w-2 rounded-full transition-all ${
                      currentSlide === index ? 'w-8 bg-blue-500' : 'bg-white/50'
                    }`}
                    aria-label={`Slide ${index + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={nextSlide}
                className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                aria-label="Slide suivant"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 cartes - Valeurs clés */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            {valueCards.map((card, index) => (
              <Card
                key={index}
                className="rounded-2xl border-0 p-8 text-center shadow-xl transition-shadow hover:shadow-2xl"
              >
                <div className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl ${card.color}`}>
                  <card.icon className="h-10 w-10 text-blue-600" />
                </div>
                <CardTitle className="mb-4 text-2xl font-bold text-gray-900">
                  {card.title}
                </CardTitle>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed text-gray-600">
                    {card.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section Benchmarking en temps réel + Vidéo */}
      <section className="bg-purple-50/50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Colonne gauche */}
            <div className="flex flex-col justify-center">
              <h2 className="mb-6 text-4xl font-bold text-gray-900 lg:text-5xl">
                Benchmarking en temps réel
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-gray-600">
                Accédez à des analyses en temps réel et comparez vos performances avec celles des autres opérateurs du secteur. 
                Notre plateforme vous offre des outils de benchmarking puissants pour optimiser vos décisions stratégiques.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Données actualisées</strong> - Mises à jour en temps réel pour des analyses à jour
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Comparaisons multi-dimensions</strong> - Comparez par région, pays ou catégorie
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Visualisations interactives</strong> - Graphiques et tableaux dynamiques
                  </p>
                </div>
              </div>
            </div>

            {/* Colonne droite - YouTube Embed */}
            <div className="flex aspect-video items-center justify-center rounded-2xl bg-gray-900 shadow-xl">
              <div className="flex flex-col items-center space-y-4 text-gray-400">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-600/20">
                  <svg className="h-10 w-10 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                  </svg>
                </div>
                <p className="text-lg font-medium">Vidéo de démonstration</p>
                <p className="text-sm">La vidéo sera bientôt disponible</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Découvrez nos meilleurs indicateurs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
              Découvrez nos meilleurs indicateurs
            </h2>
            <div className="mx-auto mb-6 h-1 w-24 bg-blue-600" />
            <p className="text-lg text-gray-600">
              Commencez le benchmarking avec notre catalogue complet d'indicateurs de performance
            </p>
            <Button 
              className="mt-6 bg-blue-600 px-8 py-6 text-base hover:bg-blue-700"
              asChild
            >
              <Link href="/catalogue" className="flex items-center space-x-2">
                <ArrowRight className="h-5 w-5" />
                <span>Accéder au catalogue</span>
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {teaserIndicators.map((indicator) => (
              <Card
                key={indicator.id}
                className="border-0 bg-gray-50/50 p-6 shadow-md transition-shadow hover:shadow-lg"
              >
                <CardHeader>
                  <div className="mb-4 flex items-center justify-between">
                    <Badge variant="outline" className="bg-blue-50 text-blue-700">
                      {indicator.period}
                    </Badge>
                    {indicator.isRestricted && (
                      <Badge variant="outline" className="flex items-center space-x-1 bg-amber-50 text-amber-700">
                        <Lock className="h-3 w-3" />
                        <span>Réservé aux membres</span>
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {indicator.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Zone placeholder pour graph */}
                  <div className="flex h-32 items-center justify-center rounded-lg bg-gray-200 text-gray-400">
                    <BarChart3 className="h-12 w-12" />
                  </div>

                  {indicator.isRestricted ? (
                    <Button 
                      variant="outline" 
                      className="w-full border-emerald-600 text-emerald-700 hover:bg-emerald-50"
                      asChild
                    >
                      <Link href="/inscription">
                        S'abonner
                      </Link>
                    </Button>
                  ) : (
                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      asChild
                    >
                      <Link href="/catalogue">
                        Détails
                      </Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section Tarifs / Abonnements */}
      <section className="bg-slate-900 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white lg:text-4xl">
              Des formules adaptées à votre besoin
            </h2>
            <p className="text-lg text-gray-300">
              Veuillez choisir la formule qui correspond le mieux à vos besoins
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative overflow-hidden rounded-2xl border-0 p-8 shadow-xl ${
                  plan.highlighted ? 'scale-105 border-4 border-emerald-500' : ''
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute top-0 right-0 bg-emerald-600 px-4 py-1 text-sm font-bold text-white">
                    POPULAIRE
                  </div>
                )}
                <CardHeader className="pb-6 text-center">
                  <CardTitle className="mb-2 text-2xl font-bold text-gray-900">
                    {plan.name}
                  </CardTitle>
                  <div className="mb-2">
                    <span className="text-5xl font-black text-gray-900">{plan.price}</span>
                    <span className="text-xl text-gray-600">€</span>
                  </div>
                  <CardDescription className="text-gray-600">
                    Par mois, sans engagement
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`mt-6 w-full py-6 text-base ${
                      plan.highlighted
                        ? 'bg-emerald-600 hover:bg-emerald-700'
                        : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                    asChild
                  >
                    <Link href="/inscription">
                      Commencer
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
