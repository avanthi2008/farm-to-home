"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";

interface FloatingWhatsAppProps {
  label: string;
}

export function FloatingWhatsApp({ label }: FloatingWhatsAppProps) {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-forest-deep/30 transition-all hover:scale-105 hover:bg-[#1ebe5d]"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
