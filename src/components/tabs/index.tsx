// Tabs.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";
import { TabBar, TabContent, TabItem } from "./styles";

type TabsContextProps = {
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
};

const TabsContext = createContext<TabsContextProps | undefined>(undefined);

function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("useTabs deve ser usado dentro de <Tabs />");
  return ctx;
}

type TabsProps = {
  defaultIndex?: number;
  children: ReactNode;
};

type TabsListProps = {
  children: ReactNode;
};

type TabsTriggerProps = {
  index: number;
  children: ReactNode;
};

type TabsPanelsProps = {
  children: ReactNode;
};

type TabsPanelProps = {
  index: number;
  children: ReactNode;
};

export function Tabs({ defaultIndex = 0, children }: TabsProps) {
  const [currentIndex, setCurrentIndex] = useState(defaultIndex);
  return (
    <TabsContext.Provider value={{ currentIndex, setCurrentIndex }}>
      {children}
    </TabsContext.Provider>
  );
}

export function TabsList({ children }: TabsListProps) {
  return (
    <TabBar>
      {children}
    </TabBar>
  );
}

export function TabsTrigger({ index, children }: TabsTriggerProps) {
  const { currentIndex, setCurrentIndex } = useTabs();
  const isActive = currentIndex === index;

  return (
    <TabItem
      active={isActive}
      onPress={() => setCurrentIndex(index)}
    >
      {children}
    </TabItem>
  );
}

export function TabsPanels({ children }: TabsPanelsProps) {
  return (
    <TabContent>
      {children}
    </TabContent>
  );
}

export function TabsPanel({ index, children }: TabsPanelProps) {
  const { currentIndex } = useTabs();
  if (currentIndex !== index) return null;
  return <>{children}</>;
}
