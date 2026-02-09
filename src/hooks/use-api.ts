import { useState, useEffect } from "react";
import {
  apiGet,
  apiPost,
  apiPut,
  apiDelete,
  apiPatch,
} from "@/lib/api";

// Types based on Prisma schema
export interface Admin {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "SUPER_ADMIN" | "ADMIN" | "EDITOR";
  status: "ACTIVE" | "PENDING" | "INACTIVE";
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Subscriber {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender?: string;
  organization?: string;
  position?: string;
  organizationType?: string;
  continent: string;
  country: string;
  nationality?: string;
  age?: string;
  isAaeamember: boolean;
  memberType?: string;
  memberCode?: string;
  website?: string;
  address?: string;
  subscriptionId?: number | null;
  status: "PENDING" | "ACTIVE" | "SUSPENDED" | "REJECTED" | "CANCELLED";
  createdAt: string;
  updatedAt: string;
  subscription?: SubscriptionFormula | null;
}

export interface SubscriptionFormula {
  id: number;
  nameFr: string;
  nameEn: string;
  descriptionFr: string;
  descriptionEn: string;
  price: number;
  featuresFr: string;
  featuresEn: string;
  visible: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Operator {
  id: number;
  code: string;
  name: string;
  sigle?: string;
  email?: string;
  phone?: string;
  website?: string;
  address?: string;
  categoryId?: number | null;
  category?: OperatorCategory | null;
  isMember: boolean;
  status: "ACTIVE" | "PENDING" | "INACTIVE";
  creationDate?: string;
  capital?: string;
  personnel?: number | null;
  orgType?: string;
  country?: string;
  region?: string;
  city?: string;
  revenue?: number | null;
  employees?: number | null;
  menEmployees?: number | null;
  womenEmployees?: number | null;
  categoryType?: string;
  createdAt: string;
  updatedAt: string;
  kpiValues?: KPIValue[];
}

export interface OperatorCategory {
  id: number;
  nameFr: string;
  nameEn: string;
  createdAt: string;
  updatedAt: string;
  operators?: Operator[];
}

export interface KPIFamily {
  id: number;
  nameFr: string;
  nameEn: string;
  descriptionFr?: string;
  descriptionEn?: string;
  icon?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
  kpis?: KPI[];
}

export interface KPI {
  id: number;
  code: string;
  nameFr: string;
  nameEn?: string;
  descriptionFr: string;
  descriptionEn?: string;
  calculationFr?: string;
  calculationEn?: string;
  measure: string;
  periodicity: string;
  type: "CALCULATED" | "DIRECT";
  status: "ACTIVE" | "INACTIVE";
  access: "PUBLIC" | "MEMBER";
  familyId: number;
  family?: KPIFamily | null;
  createdAt: string;
  updatedAt: string;
  values?: KPIValue[];
}

export interface KPIValue {
  id: number;
  operatorId: number;
  operator?: Operator | null;
  kpiId: number;
  kpi?: KPI | null;
  period: string;
  value: number;
  target?: number | null;
  progression?: string | null;
  status: "PENDING" | "VALIDATED" | "REJECTED";
  validatedAt: string | null;
  rejectedAt: string | null;
  validatedBy: number | null;
  rejectedBy: number | null;
  comment?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface HomeSlide {
  id: number;
  image: string;
  imageEn?: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  active: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface HomeSectionItem {
  id: number;
  section: "first" | "second";
  image?: string;
  imageEn?: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  link?: string;
  type: "SLIDE" | "CARD" | "VIDEO";
  active: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Continent {
  id: number;
  nameFr: string;
  nameEn: string;
  createdAt: string;
  updatedAt: string;
  countries?: Country[];
}

export interface Country {
  id: number;
  nameFr: string;
  nameEn: string;
  continentId: number;
  continent?: Continent | null;
  createdAt: string;
  updatedAt: string;
  regions?: Region[];
}

export interface Region {
  id: number;
  name: string;
  countryId: number;
  createdAt: string;
  updatedAt: string;
}

// Custom hooks for data fetching

export function useSubscribers(filters?: { status?: string; search?: string }) {
  const [subscribers, setSubscribers] = useState<Subscriber[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    async function fetchSubscribers() {
      setLoading(true);
      const params: any = {};
      if (filters?.status) params.status = filters.status;
      if (filters?.search) params.search = filters.search;
      
      const data = await apiGet<{ subscribers: Subscriber[]; stats: any }>("/subscribers", params);
      if (data) {
        setSubscribers(data.subscribers);
        setStats(data.stats);
      }
      setLoading(false);
    }

    fetchSubscribers();
  }, [filters]);

  const refetch = () => {
    const params: any = {};
    if (filters?.status) params.status = filters.status;
    if (filters?.search) params.search = filters.search;
    
    apiGet<{ subscribers: Subscriber[]; stats: any }>("/subscribers", params).then(data => {
      if (data) {
        setSubscribers(data.subscribers);
        setStats(data.stats);
      }
    });
  };

  return { subscribers, loading, stats, refetch };
}

export function useOperators(filters?: { status?: string; search?: string; country?: string }) {
  const [operators, setOperators] = useState<Operator[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    async function fetchOperators() {
      setLoading(true);
      const params: any = {};
      if (filters?.status) params.status = filters.status;
      if (filters?.search) params.search = filters.search;
      if (filters?.country) params.country = filters.country;
      
      const data = await apiGet<{ operators: Operator[]; stats: any }>("/operators", params);
      if (data) {
        setOperators(data.operators);
        setStats(data.stats);
      }
      setLoading(false);
    }

    fetchOperators();
  }, [filters]);

  const refetch = () => {
    const params: any = {};
    if (filters?.status) params.status = filters.status;
    if (filters?.search) params.search = filters.search;
    if (filters?.country) params.country = filters.country;
    
    apiGet<{ operators: Operator[]; stats: any }>("/operators", params).then(data => {
      if (data) {
        setOperators(data.operators);
        setStats(data.stats);
      }
    });
  };

  return { operators, loading, stats, refetch };
}

export function useOperatorCategories(search?: string) {
  const [categories, setCategories] = useState<OperatorCategory[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      setLoading(true);
      const params: any = {};
      if (search) params.search = search;
      
      const data = await apiGet<{ categories: OperatorCategory[] }>("/operator-categories", params);
      if (data) {
        setCategories(data.categories);
      }
      setLoading(false);
    }

    fetchCategories();
  }, [search]);

  const createCategory = async (data: { nameFr: string; nameEn: string }) => {
    return await apiPost<OperatorCategory>("/operator-categories", data);
  };

  const updateCategory = async (id: number, data: any) => {
    return await apiPut<OperatorCategory>("/operator-categories", id, data);
  };

  const deleteCategory = async (id: number) => {
    return await apiDelete("/operator-categories", id);
  };

  return { categories, loading, createCategory, updateCategory, deleteCategory };
}

export function useKPIFamilies(search?: string, includeInactive?: boolean) {
  const [families, setFamilies] = useState<KPIFamily[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFamilies() {
      setLoading(true);
      const params: any = {};
      if (search) params.search = search;
      if (includeInactive) params.includeInactive = "true";
      
      const data = await apiGet<{ families: any[] }>("/kpi-families", params);
      if (data) {
        setFamilies(data.families);
      }
      setLoading(false);
    }

    fetchFamilies();
  }, [search, includeInactive]);

  const createFamily = async (data: any) => {
    return await apiPost<KPIFamily>("/kpi-families", data);
  };

  const updateFamily = async (id: number, data: any) => {
    return await apiPut<KPIFamily>("/kpi-families", id, data);
  };

  const deleteFamily = async (id: number) => {
    return await apiDelete("/kpi-families", id);
  };

  return { families, loading, createFamily, updateFamily, deleteFamily };
}

export function useKPIs(filters?: { search?: string; familyId?: string; type?: string; includeInactive?: boolean }) {
  const [kpis, setKPIs] = useState<KPI[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchKPIs() {
      setLoading(true);
      const params: any = {};
      if (filters?.search) params.search = filters.search;
      if (filters?.familyId) params.familyId = filters.familyId;
      if (filters?.type) params.type = filters.type;
      if (filters?.includeInactive) params.includeInactive = "true";
      
      const data = await apiGet<{ kpis: KPI[] }>("/kpis", params);
      if (data) {
        setKPIs(data.kpis);
      }
      setLoading(false);
    }

    fetchKPIs();
  }, [filters]);

  const createKPI = async (data: any) => {
    return await apiPost<KPI>("/kpis", data);
  };

  const updateKPI = async (id: number, data: any) => {
    return await apiPut<KPI>("/kpis", id, data);
  };

  const deleteKPI = async (id: number) => {
    return await apiDelete("/kpis", id);
  };

  return { kpis, loading, createKPI, updateKPI, deleteKPI };
}

export function useKPIValues(filters?: { operatorId?: string; familyId?: string; year?: string; status?: string; kpiId?: string }) {
  const [kpiValues, setKPIValues] = useState<KPIValue[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchKPIValues() {
      setLoading(true);
      const params: any = {};
      if (filters?.operatorId) params.operatorId = filters.operatorId;
      if (filters?.familyId) params.familyId = filters.familyId;
      if (filters?.year) params.year = filters.year;
      if (filters?.status) params.status = filters.status;
      if (filters?.kpiId) params.kpiId = filters.kpiId;
      
      const data = await apiGet<{ kpiValues: KPIValue[] }>("/kpi-values", params);
      if (data) {
        setKPIValues(data.kpiValues);
      }
      setLoading(false);
    }

    fetchKPIValues();
  }, [filters]);

  const createKPIValue = async (data: any) => {
    return await apiPost<KPIValue>("/kpi-values", data);
  };

  const updateKPIValue = async (id: number, data: any) => {
    return await apiPut<KPIValue>("/kpi-values", id, data);
  };

  const validateKPIValue = async (id: number) => {
    return await apiPatch<KPIValue>("/kpi-values", id, { action: "validate" });
  };

  const rejectKPIValue = async (id: number, comment?: string) => {
    return await apiPatch<KPIValue>("/kpi-values", id, { action: "reject", comment });
  };

  const deleteKPIValue = async (id: number) => {
    return await apiDelete("/kpi-values", id);
  };

  return { kpiValues, loading, createKPIValue, updateKPIValue, validateKPIValue, rejectKPIValue, deleteKPIValue };
}

export function useSettingsSlides() {
  const [slides, setSlides] = useState<HomeSlide[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSlides() {
      setLoading(true);
      const data = await apiGet<{ slides: HomeSlide[] }>("/settings/slides");
      if (data) {
        setSlides(data.slides);
      }
      setLoading(false);
    }

    fetchSlides();
  }, []);

  const createSlide = async (data: any) => {
    return await apiPost<HomeSlide>("/settings/slides", data);
  };

  const updateSlide = async (id: number, data: any) => {
    return await apiPut<HomeSlide>("/settings/slides", id, data);
  };

  const deleteSlide = async (id: number) => {
    return await apiDelete("/settings/slides", id);
  };

  return { slides, loading, createSlide, updateSlide, deleteSlide };
}

export function useSettingsFormulas() {
  const [formulas, setFormulas] = useState<SubscriptionFormula[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFormulas() {
      setLoading(true);
      const data = await apiGet<{ formulas: SubscriptionFormula[] }>("/settings/formulas");
      if (data) {
        setFormulas(data.formulas);
      }
      setLoading(false);
    }

    fetchFormulas();
  }, []);

  const createFormula = async (data: any) => {
    return await apiPost<SubscriptionFormula>("/settings/formulas", data);
  };

  const updateFormula = async (id: number, data: any) => {
    return await apiPut<SubscriptionFormula>("/settings/formulas", id, data);
  };

  const deleteFormula = async (id: number) => {
    return await apiDelete("/settings/formulas", id);
  };

  return { formulas, loading, createFormula, updateFormula, deleteFormula };
}

export function useSettingsLocations() {
  const [data, setData] = useState<{ continents?: Continent[]; stats?: any } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLocations() {
      setLoading(true);
      const locations = await apiGet<any>("/settings/locations");
      if (locations) {
        setData(locations);
      }
      setLoading(false);
    }

    fetchLocations();
  }, []);

  const createContinent = async (data: any) => {
    return await apiPost<Continent>("/settings/locations", data);
  };

  const updateContinent = async (id: number, data: any) => {
    return await apiPut<Continent>("/settings/locations", id, data);
  };

  const deleteContinent = async (id: number) => {
    return await apiDelete("/settings/locations", id);
  };

  return { data, loading, createContinent, updateContinent, deleteContinent };
}

export function useSettingsHomeSections(section?: string) {
  const [items, setItems] = useState<HomeSectionItem[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchItems() {
      setLoading(true);
      const params: any = {};
      if (section) params.section = section;
      
      const data = await apiGet<{ items: HomeSectionItem[] }>("/settings/home-sections", params);
      if (data) {
        setItems(data.items);
      }
      setLoading(false);
    }

    fetchItems();
  }, [section]);

  const createHomeSectionItem = async (data: any) => {
    return await apiPost<HomeSectionItem>("/settings/home-sections", data);
  };

  const updateHomeSectionItem = async (id: number, data: any) => {
    return await apiPut<HomeSectionItem>("/settings/home-sections", id, data);
  };

  const deleteHomeSectionItem = async (id: number) => {
    return await apiDelete("/settings/home-sections", id);
  };

  return { items, loading, createHomeSectionItem, updateHomeSectionItem, deleteHomeSectionItem };
}

export function useAdmins() {
  const [admins, setAdmins] = useState<Admin[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    async function fetchAdmins() {
      setLoading(true);
      const data = await apiGet<{ admins: Admin[]; stats: any }>("/settings/admins");
      if (data) {
        setAdmins(data.admins);
        setStats(data.stats);
      }
      setLoading(false);
    }

    fetchAdmins();
  }, []);

  const createAdmin = async (data: any) => {
    return await apiPost<Admin>("/settings/admins", data);
  };

  const updateAdmin = async (id: string, data: any) => {
    return await apiPut<Admin>("/settings/admins", id, data);
  };

  const deleteAdmin = async (id: string) => {
    return await apiDelete("/settings/admins", id);
  };

  return { admins, loading, stats, createAdmin, updateAdmin, deleteAdmin };
}
