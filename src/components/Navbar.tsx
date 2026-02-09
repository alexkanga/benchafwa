'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Globe } from 'lucide-react';

export default function Navbar() {
  const [activeLink, setActiveLink] = useState('accueil');
  const [currentLang, setCurrentLang] = useState('Français');

  const navLinks = [
    { id: 'accueil', label: 'Accueil', href: '/' },
    { id: 'catalogue', label: 'Catalogue des indicateurs', href: '/catalogue' },
    { id: 'operateurs', label: 'Opérateurs', href: '/operateurs' },
    { id: 'benchmark', label: 'Benchmark', href: '/benchmark' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-[80px] items-center justify-between">
          {/* Zone gauche - Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <img
              src="/logo_aaea.jpg"
              alt="Association Africaine de l'Eau et de l'Assainissement"
              className="h-14 w-auto"
            />
            <span className="hidden font-bold text-xl text-gray-800 lg:block">
              AFWA
            </span>
          </Link>

          {/* Zone centrale - Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className={`relative text-sm font-medium transition-colors hover:text-blue-600 ${
                  activeLink === link.id
                    ? 'text-blue-600'
                    : 'text-gray-700'
                }`}
                onClick={() => setActiveLink(link.id)}
              >
                {link.label}
                {activeLink === link.id && (
                  <span className="absolute bottom-[-24px] left-0 h-0.5 w-full bg-blue-600" />
                )}
              </Link>
            ))}
          </div>

          {/* Zone droite - CTA + Langue */}
          <div className="flex items-center space-x-4">
            {/* Sélecteur langue */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                  <Globe className="h-4 w-4" />
                  <span>{currentLang}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setCurrentLang('Français')}>
                  Français
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrentLang('English')}>
                  English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Bouton inscription */}
            <Link href="/inscription">
              <Button 
                className="rounded-full bg-emerald-600 px-6 text-sm font-medium hover:bg-emerald-700"
              >
                S'inscrire
              </Button>
            </Link>

            {/* Lien connexion */}
            <Link href="/auth/login" className="hidden lg:block text-sm font-medium text-gray-700 hover:text-blue-600">
              Se connecter
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
