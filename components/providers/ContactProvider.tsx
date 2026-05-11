"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { ContactModal } from "@/components/common/ContactModal";

type ContactContextValue = {
  openContact: () => void;
};

const ContactContext = createContext<ContactContextValue | null>(null);

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const value = useMemo(() => ({ openContact: () => setOpen(true) }), []);

  return (
    <ContactContext.Provider value={value}>
      {children}
      <ContactModal open={open} onOpenChange={setOpen} />
    </ContactContext.Provider>
  );
}

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) {
    throw new Error("useContact must be used inside ContactProvider");
  }
  return ctx;
}
