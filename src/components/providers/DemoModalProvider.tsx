"use client";

import React, { createContext, useContext, useState } from "react";
import { DemoModal } from "@/components/ui/DemoModal";

interface DemoModalContextValue {
  openDemoModal: (source?: string) => void;
  closeDemoModal: () => void;
}

const DemoModalContext = createContext<DemoModalContextValue | undefined>(
  undefined
);

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState("Marketing Web");

  const openDemoModal = (triggerSource = "Marketing Web") => {
    setSource(triggerSource);
    setIsOpen(true);
  };

  const closeDemoModal = () => setIsOpen(false);

  return (
    <DemoModalContext.Provider value={{ openDemoModal, closeDemoModal }}>
      {children}
      <DemoModal isOpen={isOpen} onClose={closeDemoModal} source={source} />
    </DemoModalContext.Provider>
  );
}

export function useDemoModal() {
  const ctx = useContext(DemoModalContext);
  if (!ctx) {
    throw new Error("useDemoModal must be used inside DemoModalProvider");
  }
  return ctx;
}
