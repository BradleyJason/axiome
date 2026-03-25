"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function ChatbotPlaceholder() {
  const [open, setOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="flex w-80 flex-col rounded-2xl border p-5 shadow-2xl"
            style={{ backgroundColor: "#111111", borderColor: "rgba(255,255,255,0.10)" }}
          >
            <MessageCircle size={24} style={{ color: "#4F7FFF" }} className="mb-2" />
            <p className="mb-1 font-sans text-sm font-semibold text-primary">Bientôt disponible</p>
            <p className="font-sans text-sm text-muted">
              Le chatbot Axiome arrive prochainement. En attendant, contactez-nous par email ou via le formulaire.
            </p>
            <a
              href="/#contact"
              className="mt-3 block rounded-lg px-4 py-2 text-center font-sans text-sm font-medium text-white"
              style={{ backgroundColor: "#4F7FFF" }}
              onClick={() => setOpen(false)}
            >
              Nous contacter
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="relative"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <AnimatePresence>
          {showTooltip && !open && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15 }}
              className="absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-lg px-3 py-1.5 font-sans text-xs text-white"
              style={{ backgroundColor: "#1a1a1a", border: "1px solid rgba(255,255,255,0.10)" }}
            >
              Chat bientôt disponible
            </motion.div>
          )}
        </AnimatePresence>

        <button
          suppressHydrationWarning
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le chat"
          className="flex h-[52px] w-[52px] items-center justify-center rounded-full shadow-lg transition-opacity duration-200 hover:opacity-90"
          style={{ backgroundColor: "#4F7FFF" }}
        >
          <MessageCircle size={22} className="text-white" />
        </button>
      </div>
    </div>
  );
}
