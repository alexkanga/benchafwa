'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [currentLang, setCurrentLang] = useState('Français');

  return (
    <footer className="mt-auto border-t border-gray-200 bg-slate-950 py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center space-y-2 text-center">
          <p className="text-sm text-gray-400">
            {currentLang === 'Français' 
              ? 'Copyright © 2026 Association Africaine de l\'Eau et de l\'Assainissement'
              : 'Copyright © 2026 African Water and Sanitation Association'
            }
          </p>
          <div className="flex items-center space-x-4 text-xs text-gray-500">
            <Link href="/mentions-legales" className="hover:text-gray-300">
              Mentions légales
            </Link>
            <span className="text-gray-700">|</span>
            <Link href="/politique-confidentialite" className="hover:text-gray-300">
              Politique de confidentialité
            </Link>
            <span className="text-gray-700">|</span>
            <Link href="/contact" className="hover:text-gray-300">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
