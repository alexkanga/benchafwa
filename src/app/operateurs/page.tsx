'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building, MapPin, Calendar, DollarSign } from 'lucide-react';

interface Operator {
  id: string;
  name: string;
  logo?: string;
  code: string;
  createdAt: string;
  capital: string;
  headquarters: string;
  country: string;
  city: string;
  isMember: boolean;
  employees?: number;
  category?: string;
}

const mockOperators: Operator[] = [
  {
    id: '1',
    name: 'SODECI',
    code: 'SODECI',
    createdAt: '1995-03-15',
    capital: '50 000 000 000 FCFA',
    headquarters: 'Abidjan',
    country: 'Côte d\'Ivoire',
    city: 'Abidjan',
    isMember: true,
    employees: 3500,
    category: 'Grand opérateur'
  },
  {
    id: '2',
    name: 'ONEE',
    code: 'ONEE',
    createdAt: '1987-08-20',
    capital: '45 000 000 000 FCFA',
    headquarters: 'Rabat',
    country: 'Maroc',
    city: 'Rabat',
    isMember: true,
    employees: 4200,
    category: 'Grand opérateur'
  },
  {
    id: '3',
    name: 'ONEP',
    code: 'ONEP',
    createdAt: '1992-11-10',
    capital: '38 000 000 000 FCFA',
    headquarters: 'Cotonou',
    country: 'Bénin',
    city: 'Cotonou',
    isMember: true,
    employees: 1800,
    category: 'Moyen opérateur'
  },
  {
    id: '4',
    name: 'SDE',
    code: 'SDE',
    createdAt: '1998-05-25',
    capital: '28 000 000 000 FCFA',
    headquarters: 'Dakar',
    country: 'Sénégal',
    city: 'Dakar',
    isMember: true,
    employees: 2100,
    category: 'Moyen opérateur'
  },
  {
    id: '5',
    name: 'SONEDE',
    code: 'SONEDE',
    createdAt: '2001-09-12',
    capital: '22 000 000 000 FCFA',
    headquarters: 'Tunis',
    country: 'Tunisie',
    city: 'Tunis',
    isMember: false,
    employees: 1500,
    category: 'Petit opérateur'
  },
  {
    id: '6',
    name: 'CIE',
    code: 'CIE',
    createdAt: '1990-02-28',
    capital: '55 000 000 000 FCFA',
    headquarters: 'Nairobi',
    country: 'Kenya',
    city: 'Nairobi',
    isMember: true,
    employees: 5100,
    category: 'Grand opérateur'
  },
  {
    id: '7',
    name: 'DEWSA',
    code: 'DEWSA',
    createdAt: '2005-07-18',
    capital: '35 000 000 000 FCFA',
    headquarters: 'Lomé',
    country: 'Togo',
    city: 'Lomé',
    isMember: true,
    employees: 950,
    category: 'Petit opérateur'
  },
  {
    id: '8',
    name: 'NWSC',
    code: 'NWSC',
    createdAt: '1985-12-03',
    capital: '42 000 000 000 FCFA',
    headquarters: 'Kampala',
    country: 'Ouganda',
    city: 'Kampala',
    isMember: true,
    employees: 3800,
    category: 'Grand opérateur'
  }
];

export default function OperateursPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  // Pagination
  const totalPages = Math.ceil(mockOperators.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedOperators = mockOperators.slice(startIndex, startIndex + pageSize);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />

      {/* Bandeau titre */}
      <section className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">CATALOGUE DES OPÉRATEURS</h1>
          <div className="mt-2 h-1 w-24 bg-blue-600" />
        </div>
      </section>

      {/* Zone principale - Grille de cards */}
      <div className="container mx-auto flex-grow px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginatedOperators.map((operator) => (
            <Card
              key={operator.id}
              className="group overflow-hidden border-0 shadow-md transition-all hover:shadow-xl"
            >
              {/* Bannière image/logo */}
              <div className="relative h-32 bg-gradient-to-br from-blue-600 to-blue-800">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                    <Building className="h-8 w-8 text-white/80" />
                  </div>
                </div>
                {operator.isMember && (
                  <Badge className="absolute right-3 top-3 bg-emerald-500 text-white">
                    Membre
                  </Badge>
                )}
              </div>

              <CardContent className="p-6">
                {/* Nom de l'opérateur */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {operator.name}
                  </h3>
                  <p className="text-sm text-gray-500">{operator.code}</p>
                </div>

                {/* Bloc d'informations */}
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />
                    <div className="flex-1">
                      <div className="text-sm text-gray-500">Date de création</div>
                      <div className="text-sm font-medium text-gray-900">
                        {new Date(operator.createdAt).toLocaleDateString('fr-FR', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <DollarSign className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />
                    <div className="flex-1">
                      <div className="text-sm text-gray-500">Capital</div>
                      <div className="text-sm font-medium text-gray-900">
                        {operator.capital}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />
                    <div className="flex-1">
                      <div className="text-sm text-gray-500">Siège social</div>
                      <div className="text-sm font-medium text-gray-900">
                        {operator.country} -- {operator.city}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bouton d'action */}
                <Button
                  className="mt-6 w-full bg-blue-600 hover:bg-blue-700"
                  asChild
                >
                  <Link href={`/operateurs/${operator.id}`}>
                    Voir les détails
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex items-center justify-center space-x-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
          >
            &lt;
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                currentPage === page
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-100'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
          >
            &gt;
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
