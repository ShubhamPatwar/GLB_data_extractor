import { useState, useEffect } from 'react';
import { Model3D } from '@/types/model';

const STORAGE_KEY = '3d-models-data';

export function useModels() {
  const [models, setModels] = useState<Model3D[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setModels(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse stored models:', e);
      }
    }
    setIsLoading(false);
  }, []);

  const saveModels = (newModels: Model3D[]) => {
    setModels(newModels);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newModels));
  };

  const addModel = (model: Omit<Model3D, 'id' | 'createdAt'>) => {
    const newModel: Model3D = {
      ...model,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    saveModels([...models, newModel]);
    return newModel;
  };

  const deleteModel = (id: string) => {
    saveModels(models.filter((m) => m.id !== id));
  };

  const clearAll = () => {
    saveModels([]);
  };

  return {
    models,
    isLoading,
    addModel,
    deleteModel,
    clearAll,
  };
}
