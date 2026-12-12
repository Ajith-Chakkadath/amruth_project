"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ApplyNowCard, { type ApplyNowModalContent } from "./ApplyNowCard";

export default function ApplyNowModal({ content }: { content: ApplyNowModalContent }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isOpen = searchParams.get("apply") === "1";
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previouslyFocusedRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      previouslyFocusedRef.current?.focus();
    };
  }, [isOpen]);

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable || focusable.length === 0) return;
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

  function closeModal() {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("apply");
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      className="apply-now-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-now-form-title"
      aria-describedby="apply-now-form-description"
      onKeyDown={handleDialogKeyDown}
    >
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
