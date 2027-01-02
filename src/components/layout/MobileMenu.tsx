"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { NavLinks } from "@/components/layout/NavLinks";

interface MobileMenuProps {
  linkClassName: string;
}

export function MobileMenu(props: MobileMenuProps) {
  const pathname = usePathname();

  // Reset the disclosure on every route change, including Back and Forward.
  return <MenuDisclosure key={pathname} {...props} />;
}

function MenuDisclosure({ linkClassName }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function closeAndFocusButton() {
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) return;

    function dismissOutside(event: Event) {
      const target = event.target;
      if (
        target instanceof Node &&
        !menuRef.current?.contains(target) &&
        !buttonRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeAndFocusButton();
    }

    menuRef.current?.querySelector("a")?.focus();
    document.addEventListener("pointerdown", dismissOutside, true);
    document.addEventListener("focusin", dismissOutside, true);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", dismissOutside, true);
      document.removeEventListener("focusin", dismissOutside, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  function onLinkClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.currentTarget.getAttribute("aria-current") === "page") {
      closeAndFocusButton();
    } else {
      setIsOpen(false);
    }
  }

  return (
    <div className="shrink-0 lg:hidden noscript:hidden">
      <button
        onClick={() => setIsOpen((open) => !open)}
        ref={buttonRef}
        aria-controls="mobile-menu"
        className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-surface-foreground hover:bg-surface-foreground/10 hover:text-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        aria-label="Menu"
        aria-expanded={isOpen}
      >
        <Menu />
      </button>
      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          ref={menuRef}
          className="absolute top-full right-6 z-20 mt-2 flex flex-col items-start rounded border border-surface-border bg-surface px-6 py-2 whitespace-nowrap text-surface-foreground shadow-md"
        >
          <NavLinks
            onClick={onLinkClick}
            linkClassName={`${linkClassName} flex min-h-11 items-center`}
          />
        </nav>
      )}
    </div>
  );
}
