"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Building2,
  TrendingUp,
  Database,
  DollarSign,
  Activity,
  CheckCircle,
  Clock,
  ArrowUpRight,
  Settings
} from "lucide-react";
import {
  useSubscribers,
  useOperators,
  useKPIFamilies,
  useKPIs,
  useKPIValues,
  useAdmins,
} from "@/hooks/use-api";

export default function AdminDashboardPage() {
  const { subscribers, loading: subscribersLoading, stats: subscriberStats, refetch: refetchSubscribers } = useSubscribers();
  const { operators, loading: operatorsLoading, stats: operatorStats } = useOperators();
  const { families: kpiFamilies, loading: kpiFamiliesLoading } = useKPIFamilies();
  const { kpis, loading: kpisLoading } = useKPIs();
  const { kpiValues, loading: kpiValuesLoading } = useKPIValues();
  const { admins, loading: adminsLoading, stats: adminStats } = useAdmins();

  const allLoading = subscribersLoading || operatorsLoading || kpiFamiliesLoading || kpisLoading || kpiValuesLoading || adminsLoading;

  // Calculate dashboard stats
  const totalSubscribers = subscriberStats?.total || 0;
  const totalOperators = operatorStats?.total || 0;
  const totalKPIs = kpis?.length || 0;
  const totalKPIValues = kpiValues?.length || 0;
  const totalAdmins = adminStats?.total || 0;

  const revenue = kpiValues?.reduce((sum, val) => {
    const kpi = kpis?.find(k => k.id === val.kpiId);
    if (kpi && kpi.access === "PUBLIC") {
      return sum + (val.value || 0);
    }
    return sum;
  }, 0);

  const pendingKPIValues = kpiValues?.filter(v => v.status === "PENDING")?.length || 0;

  const kpiCards = [
    {
      title: "Total abonnés",
      value: totalSubscribers,
      change: `+${Math.round((totalSubscribers / 100) * 10)}%`,
      positive: true,
      icon: <Users className="h-6 w-6" />,
      color: "blue"
    },
  ];

  const recentActivities = (subscribers || []).slice(0, 5).map((sub, index) => ({
    id: index + 1,
    type: "subscription",
    title: `Nouvel abonné: ${sub.firstName} ${sub.lastName}`,
    description: sub.organization || "Particulier",
    time: "Il y a " + (index + 1) + "h",
    status: "completed",
    user: `${sub.firstName} ${sub.lastName}`,
  }));

  const kpiActivities = (kpiValues || []).slice(0, 3).map((val, index) => ({
    id: index + 1,
    type: "data",
    title: `Données KPI soumises`,
    description: `${val.period} - ${kpis?.find(k => k.id === val.kpiId)?.nameFr || "KPI"}`,
    time: "Il y a " + (index + 1) + "h",
    status: "pending",
    user: kpis?.find(k => k.id === val.kpiId)?.nameEn || "KPI",
  }));

  const operatorActivities = (operators || []).slice(0, 2).map((op, index) => ({
    id: index + 10,
    type: "operator",
    title: `Nouvel opérateur: ${op.name}`,
    description: `${op.city || op.country || "Afrique"} - ${op.code}`,
    time: "Il y a " + (index + 1) + "h",
    status: "completed",
    user: op.code,
  }));

  const approvalActivities = (kpiValues || []).slice(0, 2).filter(v => v.status === "PENDING").map((val, index) => ({
    id: index + 15,
    type: "data",
    title: "Validation KPI",
    description: `${kpis?.find(k => k.id === val.kpiId)?.nameFr || "KPI"} - ${operators?.find(o => o.id === val.operatorId)?.code || "OP"}`,
    time: "Il y a " + (index + 1) + "h",
    status: "approved",
    user: admins?.[0]?.firstName || "Admin",
  }));

  const allActivities = [...recentActivities, ...kpiActivities, ...operatorActivities, ...approvalActivities].slice(0, 5);

  const upcomingTasks = [
    {
      id: 1,
      title: "Valider les données Q1 2024",
      priority: "high",
      due: "15/01/2024"
    },
    {
      id: 2,
      title: "Revue des abonnements expirés",
      priority: "medium",
      due: "20/01/2024"
    },
    {
      id: 3,
      title: "Mise à jour des familles d'indicateurs",
      priority: "low",
      due: "25/01/2024"
    },
    {
      id: 4,
      title: "Export du rapport annuel",
      priority: "high",
      due: "18/01/2024"
    },
  ];

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-500">Vue d'ensemble de la plateforme</p>
      </div>

      {allLoading ? (
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 border-t-blue-900"></div>
        </div>
      ) : (
        <>
          {/* KPI Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {kpiCards.map((kpi, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`rounded-full p-2 ${
                        kpi.color === 'blue' ? 'bg-blue-100' :
                        kpi.color === 'green' ? 'bg-green-100' :
                        kpi.color === 'purple' ? 'bg-purple-100' :
                        kpi.color === 'orange' ? 'bg-orange-100' :
                        'bg-emerald-100'
                      }`}>
                        {kpi.icon}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{kpi.title}</p>
                        <p className={`text-xs ${
                          kpi.positive ? 'text-green-600' : 'text-red-600'
                        }`}>{kpi.change}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-3xl font-bold text-gray-900">{kpi.value}</h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Activités récentes */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="lg:col-span-2 border-0 shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Activités récentes</CardTitle>
                  <Button variant="outline" size="sm">
                    Voir tout
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {allActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-4 border-b border-gray-100 pb-4 last:border-0">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                        activity.status === 'completed' ? 'bg-green-100' :
                        activity.status === 'approved' ? 'bg-blue-100' :
                        activity.status === 'pending' ? 'bg-amber-100' :
                        'bg-gray-100'
                      }`}>
                        {activity.type === 'subscription' && <Users className="h-5 w-5 text-blue-600" />}
                        {activity.type === 'data' && <Database className="h-5 w-5 text-purple-600" />}
                        {activity.type === 'operator' && <Building2 className="h-5 w-5 text-green-600" />}
                        {activity.status === 'approved' && <CheckCircle className="h-5 w-5 text-emerald-600" />}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-start justify-between">
                          <h4 className="text-sm font-semibold text-gray-900">{activity.title}</h4>
                          <span className="text-xs text-gray-500">{activity.time}</span>
                        </div>
                        <p className="text-sm text-gray-600">{activity.description}</p>
                        <p className="text-xs text-gray-400">Par {activity.user}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tâches à venir */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Tâches à venir</CardTitle>
                  <Badge variant="outline">4 tâches</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingTasks.map((task) => (
                    <div key={task.id} className="flex items-start space-x-4 border-b border-gray-100 pb-3 last:border-0">
                      <div className={`w-2 h-2 mt-2 rounded ${
                        task.priority === 'high' ? 'bg-red-500' :
                        task.priority === 'medium' ? 'bg-amber-500' :
                        'bg-blue-500'
                      }`} />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-start justify-between">
                          <h4 className="text-sm font-semibold text-gray-900">{task.title}</h4>
                          <Clock className="h-4 w-4 text-gray-500" />
                        </div>
                        <p className="text-sm text-gray-600">{task.due}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Statistiques rapides */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Performance du système</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Temps de réponse</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-gray-900">1.2s</span>
                    <span className="text-sm text-green-600 ml-2">Excellent</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Disponibilité</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-gray-900">99.9%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Distribution par statut</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center space-x-8">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Actifs</span>
                      <span className="text-2xl font-bold text-green-600">124</span>
                    </div>
                    <div className="h-2 w-full bg-green-600 rounded-full"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">En attente</span>
                      <span className="text-2xl font-bold text-amber-500">28</span>
                    </div>
                    <div className="h-2 w-full bg-amber-500 rounded-full"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Validés</span>
                      <span className="text-2xl font-bold text-emerald-500">4</span>
                    </div>
                    <div className="h-2 w-full bg-emerald-500 rounded-full"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions rapides */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Actions rapides</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <Button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white">
                  <Users className="h-5 w-5" />
                  <span>Gérer les abonnés</span>
                </Button>
                <Button className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white">
                  <Database className="h-5 w-5" />
                  <span>Importer des données KPI</span>
                </Button>
                <Button className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white">
                  <TrendingUp className="h-5 w-5" />
                  <span>Générer un rapport</span>
                </Button>
                <Button variant="outline" className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>Paramètres système</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
