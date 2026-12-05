import React, { useState, useCallback, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import { ToastContext } from "./ToastContext";

const MotionDiv = motion.div;

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const showToast = useCallback((message, subtext = "") => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setToast({ id: Date.now(), message, subtext });
    timerRef.current = setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  const copyToClipboard = useCallback(
    async (text, label = "Copied to clipboard!") => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label, text);
      } catch {
        showToast("Copy unavailable", text);
      }
    },
    [showToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, copyToClipboard }}>
      {children}

      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-6 right-6 z-[60] pointer-events-none max-w-sm w-[calc(100vw-3rem)] sm:w-auto"
      >
        <AnimatePresence>
          {toast && (
            <MotionDiv
              key={toast.id}
              role="status"
              initial={prefersReducedMotion ? false : { y: 24, opacity: 0, scale: 0.95 }}
              animate={prefersReducedMotion ? undefined : { y: 0, opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { y: 16, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto bg-accent text-brutal-black border-[3px] border-brutal-black shadow-brutal-lg p-4 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className="w-8 h-8 bg-brutal-black text-accent flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Check size={18} strokeWidth={3} />
                </span>
                <div className="min-w-0">
                  <p className="font-black uppercase text-sm leading-tight">
                    {toast.message}
                  </p>
                  {toast.subtext && (
                    <p className="font-mono text-xs font-bold truncate text-brutal-black/80">
                      {toast.subtext}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss notification"
                className="p-1 border-[2px] border-brutal-black bg-brutal-white hover:bg-primary transition-colors motion-reduce:transition-none cursor-pointer shrink-0"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </MotionDiv>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
