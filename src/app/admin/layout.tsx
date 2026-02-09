'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  LayoutDashboard,
  Users,
  Building2,
  TrendingUp,
  Database,
  Home as HomeIcon,
  Settings,
  Calculator,
  Map,
  Shield,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu
} from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
  badge?: string | number;
}

const menuStructure: {
  main: MenuItem;
  sections: {
    title: string;
    items: MenuItem[];
  }[];
}[] = [
  {
    main: {
      id: 'dashboard',
      label: 'Tableau de bord',
      icon: <LayoutDashboard className="h-5 w-5" />,
      href: '/admin'
    }
  },
  {
    sections: [
      {
        title: 'Utilisateurs',
        items: [
          {
            id: 'subscribers',
            label: 'Abonnés',
            icon: <Users className="h-5 w-5" />,
            href: '/admin/subscribers',
            badge: '24'
          },
          {
            id: 'operators',
            label: 'Opérateurs',
            icon: <Building2 className="h-5 w-5" />,
            href: '/admin/operators'
          }
        ]
      }
    ]
  },
  {
    sections: [
      {
        title: 'Indicateurs',
        items: [
          {
            id: 'kpi-families',
            label: 'Familles d\'indicateurs',
            icon: <TrendingUp className="h-5 w-5" />,
            href: '/admin/kpi-families'
          },
          {
            id: 'kpis',
            label: 'Indicateurs',
            icon: <Database className="h-5 w-5" />,
            href: '/admin/kpis'
          },
          {
            id: 'kpi-values',
            label: 'Données des indicateurs',
            icon: <TrendingUp className="h-5 w-5" />,
            href: '/admin/kpi-values'
          }
        ]
      }
    ]
  },
  {
    sections: [
      {
        title: 'Paramétrage',
        items: [
          {
            id: 'settings-home',
            label: 'Page accueil',
            icon: <HomeIcon className="h-5 w-5" />,
            href: '/admin/settings/home'
          },
          {
            id: 'settings-formulas',
            label: 'Formules abonnements',
            icon: <Calculator className="h-5 w-5" />,
            href: '/admin/settings/formulas'
          },
          {
            id: 'settings-locations',
            label: 'Localisations',
            icon: <Map className="h-5 w-5" />,
            href: '/admin/settings/locations'
          },
          {
            id: 'settings-admins',
            label: 'Administrateurs',
            icon: <Shield className="h-5 w-5" />,
            href: '/admin/settings/admins'
          }
        ]
      }
    ]
  }
];

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());
  const [collapsedSubMenus, setCollapsedSubMenus] = useState<Set<string>>(new Set());

  const toggleSection = (sectionTitle: string) => {
    setCollapsedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionTitle)) {
        newSet.delete(sectionTitle);
      } else {
        newSet.add(sectionTitle);
      }
      return newSet;
    });
  };

  const toggleSubMenu = (sectionTitle: string) => {
    setCollapsedSubMenus(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionTitle)) {
        newSet.delete(sectionTitle);
      } else {
        newSet.add(sectionTitle);
      }
      return newSet;
    });
  };

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  };

  const handleLogout = () => {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter?')) {
      router.push('/');
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:w-64 lg:w-72`}
      >
        {/* Logo en haut du sidebar */}
        <div className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4">
          <div className="flex items-center space-x-3">
            <img
              src="/logo_aaea.jpg"
              alt="AAEA"
              className="h-8 w-auto"
            />
            <div className="flex flex-col">
              <span className="text-xs font-bold text-gray-900">AFWA</span>
              <span className="text-xs text-gray-500">Admin</span>
            </div>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden text-gray-500 hover:text-gray-700"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {/* Tableau de bord */}
          <Link href="/admin" className="group">
            <div className={`flex items-center space-x-3 rounded-lg px-3 py-2.5 transition-colors ${
              isActive('/admin')
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}>
              <LayoutDashboard className="h-5 w-5" />
              <span className="font-medium">Tableau de bord</span>
            </div>
          </Link>

          {/* Sections avec sous-menus */}
          {menuStructure.map((group, groupIndex) => 
            group.sections && (
              <div key={groupIndex} className="space-y-2">
                {group.sections.map((section) => (
                  <div key={section.title}>
                    <button
                      onClick={() => toggleSection(section.title)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
                    >
                      <div className="flex items-center space-x-3">
                        <Users className="h-5 w-5" />
                        <span>{section.title}</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          collapsedSections.has(section.title) ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Sous-menu */}
                    {!collapsedSections.has(section.title) && (
                      <div className="mt-2 space-y-1">
                        {section.items.map((item) => (
                          <Link
                            key={item.id}
                            href={item.href}
                            onClick={() => {
                              if (window.innerWidth < 768) {
                                setIsMobileMenuOpen(false);
                              }
                            }}
                            className={`group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                              isActive(item.href)
                                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                : 'text-gray-600 hover:bg-gray-50'
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              {item.icon}
                              <span>{item.label}</span>
                            </div>
                            {item.badge && (
                              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                                {typeof item.badge === 'number' ? item.badge : '24'}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )
          )}
        </nav>

        {/* Footer sidebar */}
        <div className="border-t border-gray-200 p-4">
          <Link
            href="/"
            className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
          >
            <HomeIcon className="h-4 w-4" />
            <span>Retour au site</span>
          </Link>
        </div>
      </aside>

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col md:ml-64 lg:ml-72">
        {/* Header du haut */}
        <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-500 hover:text-gray-700"
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="flex items-center space-x-2">
              <Settings className="h-5 w-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">
                {pathname === '/admin' && 'Tableau de bord'}
                {pathname === '/admin/subscribers' && 'Abonnés'}
                {pathname === '/admin/operators' && 'Opérateurs'}
                {pathname.startsWith('/admin/kpi-') && 'Indicateurs'}
                {pathname.startsWith('/admin/settings') && 'Paramétrage'}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">Admin</div>
              <div className="text-xs text-gray-500">Super Admin</div>
            </div>
            <Avatar className="h-9 w-9 border border-gray-200">
              <AvatarFallback className="bg-blue-600 text-white font-medium">
                A
              </AvatarFallback>
            </Avatar>

            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-gray-500 hover:text-red-600"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Contenu de la page */}
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {children}
        </main>
      </div>

      {/* Overlay mobile */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
