import { useState, useEffect } from "react";
import { PlannedApplication } from "@/types/planned";

const STORAGE_KEY = "applyvault_planned";

export function usePlanned() {
  const [planned, setPlanned] = useState<PlannedApplication[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setPlanned(JSON.parse(stored));
      } catch {
        // ignore
      }
    }
    setIsLoaded(true);
  }, []);

  const save = (items: PlannedApplication[]) => {
    setPlanned(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  };

  const addPlanned = (item: Omit<PlannedApplication, "id" | "createdAt">) => {
    const newItem: PlannedApplication = {
      ...item,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    save([newItem, ...planned]);
    return newItem;
  };

  const updatePlanned = (id: string, updates: Partial<Omit<PlannedApplication, "id" | "createdAt">>) => {
    save(planned.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const deletePlanned = (id: string) => {
    save(planned.filter((p) => p.id !== id));
  };

  const getPlanned = (id: string) => planned.find((p) => p.id === id);

  return { planned, isLoaded, addPlanned, updatePlanned, deletePlanned, getPlanned };
}
