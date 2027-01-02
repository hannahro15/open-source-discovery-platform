"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { NavLinks } from "@/components/layout/NavLinks";

interface MobileMenuProps {
  linkClassName: string;
}

export function MobileMenu({ linkClassName }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      menuRef.current?.querySelector("a")?.focus();
    }
  }, [isOpen]);

  function toggleMenu() {
    setIsOpen(!isOpen);
  }

  function closeMenu() {
    setIsOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      closeMenu();
      buttonRef.current?.focus();
    }
  }

  return (
    <div
      className="shrink-0 lg:hidden noscript:hidden"
      onKeyDown={handleKeyDown}
    >
      <button
        onClick={toggleMenu}
        ref={buttonRef}
        aria-controls="mobile-menu"
        className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-surface-foreground hover:bg-surface-foreground/10 hover:text-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        aria-label="Menu"
        aria-expanded={isOpen}
      >
        {isOpen ? <X /> : <Menu />}
      </button>
      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          ref={menuRef}
          onClick={closeMenu}
          className="absolute top-full right-6 z-20 mt-2 flex flex-col items-start rounded border border-surface-border bg-surface px-6 py-2 whitespace-nowrap text-surface-foreground shadow-md"
        >
          <NavLinks
            linkClassName={`${linkClassName} flex min-h-11 items-center`}
          />
        </nav>
      )}
    </div>
  );
}
