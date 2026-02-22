import React, { createContext, useContext, useState } from "react";
import type { ReactNode, Dispatch, SetStateAction } from "react";

export type FilterType = {
  period: "daily" | "weekly" | "monthly";
  start_date?: string;
  end_date?: string;
  user_type?: string;
  item_id?: string;
};

type FilterContextType = {
  filters: FilterType;
  setFilters: Dispatch<SetStateAction<FilterType>>;
};

const FilterContext = createContext<FilterContextType | null>(null);

export const FilterProvider = ({ children }: { children: ReactNode }) => {
  const [filters, setFilters] = useState<FilterType>({
    period: "monthly",
  });

  return (
    <FilterContext.Provider value={{ filters, setFilters }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);

  if (!context) {
    throw new Error("useFilter must be used within FilterProvider");
  }

  return context;
};
