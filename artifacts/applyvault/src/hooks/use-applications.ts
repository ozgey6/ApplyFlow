import { useState, useEffect } from "react";
import { Application } from "@/types/application";

const STORAGE_KEY = "applyvault_data";

export function useApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setApplications(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse applications from local storage", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const saveApplications = (newApps: Application[]) => {
    setApplications(newApps);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newApps));
  };

  const addApplication = (app: Omit<Application, "id" | "createdAt">) => {
    const newApp: Application = {
      ...app,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    saveApplications([newApp, ...applications]);
    return newApp;
  };

  const updateApplication = (id: string, updates: Partial<Omit<Application, "id" | "createdAt">>) => {
    const newApps = applications.map((app) => 
      app.id === id ? { ...app, ...updates } : app
    );
    saveApplications(newApps);
  };

  const deleteApplication = (id: string) => {
    const newApps = applications.filter((app) => app.id !== id);
    saveApplications(newApps);
  };

  const getApplication = (id: string) => {
    return applications.find((app) => app.id === id);
  };

  return {
    applications,
    isLoaded,
    addApplication,
    updateApplication,
    deleteApplication,
    getApplication,
  };
}
