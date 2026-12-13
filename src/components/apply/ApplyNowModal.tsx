"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ApplyNowCard, { type ApplyNowModalContent } from "./ApplyNowCard";

export default function ApplyNowModal({ content }: { content: ApplyNowModalContent }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isOpen = searchParams.get("apply") === "1";
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const closeModal = useCallback(() => {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("apply");
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }, [pathname, router, searchParams]);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeModal();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = document.querySelector<HTMLElement>(".apply-now-modal__content");
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>('button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])'),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prev;
      previousFocus?.focus();
    };
  }, [closeModal, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="apply-now-modal" role="dialog" aria-modal="true" aria-labelledby="apply-now-modal-title">
      <button type="button" className="apply-now-modal__backdrop" onClick={closeModal} aria-label="Close" />
      <div className="apply-now-modal__content">
        <button ref={closeButtonRef} type="button" className="apply-now-modal__close" onClick={closeModal} aria-label="Close">
          ×
        </button>
        <ApplyNowCard content={content} />
      </div>
    </div>
  );
}
