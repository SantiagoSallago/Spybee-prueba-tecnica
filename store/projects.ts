import { create } from "zustand";

interface User {
  name: string;
  lastName: string;
}

interface Incident {
  _id: string;
  status: string;
  item: string;
  description: string;
  owner: string;
  tag: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  limitDate: string;
  createdAt: string;
  updatedAt: string;
}

interface Position {
  _id: string;
  lat: number;
  lng: number;
}

interface Project {
  _id: string;
  title: string;
  projectPlanData: {
    plan: string;
  };
  status: string;
  img: string;
  lastVisit: string;
  position: Position;
  users: User[];
  clientData: {
    title: string;
    _id: string;
  };
  city: string;
  lastUpdated: string;
  partnerClients: any[];
  companyId: string;
  address: string;
  projectClientAdmin: string[];
  createdAt: string;
  incidents: Incident[];
}

interface State {
  projects: Project[];
  search: string;
  selectedProject: Project | null;
  setProjects: (projects: Project[]) => void;
  setSearch: (s: string) => void;
  setSelectedProject: (p: Project) => void;
}

export const useProjectStore = create<State>((set) => ({
  projects: [],
  search: "",
  selectedProject: null,
  setProjects: (projects) => set({ projects }),
  setSearch: (s) => set({ search: s }),
  setSelectedProject: (p) => set({ selectedProject: p }),
}));