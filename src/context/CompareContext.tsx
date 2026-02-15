import { createContext, useContext, useState, ReactNode } from "react";
import { Car } from "@/data/cars";

interface CompareContextType {
  compareList: Car[];
  addToCompare: (car: Car) => void;
  removeFromCompare: (carId: string) => void;
  isInCompare: (carId: string) => boolean;
  clearCompare: () => void;
  canAdd: boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export const CompareProvider = ({ children }: { children: ReactNode }) => {
  const [compareList, setCompareList] = useState<Car[]>([]);

  const addToCompare = (car: Car) => {
    if (compareList.length < 3 && !compareList.find((c) => c.id === car.id)) {
      setCompareList((prev) => [...prev, car]);
    }
  };

  const removeFromCompare = (carId: string) => {
    setCompareList((prev) => prev.filter((c) => c.id !== carId));
  };

  const isInCompare = (carId: string) => {
    return compareList.some((c) => c.id === carId);
  };

  const clearCompare = () => setCompareList([]);

  return (
    <CompareContext.Provider
      value={{
        compareList,
        addToCompare,
        removeFromCompare,
        isInCompare,
        clearCompare,
        canAdd: compareList.length < 3,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
};
