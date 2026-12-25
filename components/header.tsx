"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "./brand";
import { clinic } from "@/lib/clinic";

export function Header({ book }: { book: () => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = clinic.nav
      .map(([, id]) => document.getElementById(id)!)
      .filter(Boolean)
      .sort((a, b) => a.offsetTop - b.offsetTop);
    function update() {
      const current = sections
        .filter((s) => s.getBoundingClientRect().top <= 145)
        .at(-1);
      setActive(current?.id || "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    function esc(e: KeyboardEvent) {
      if (open && e.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    document.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const links = clinic.nav.map(([label, id]) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={active === id ? "location" : undefined}
      onClick={() => setOpen(false)}
    >
      {label}
    </a>
  ));
  return (
    <header className="site-header">
      <div className="wrap head-row">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links}
        </nav>
        <div className="head-actions">
          <button className="button header-book" onClick={book}>
            Book Appointment <ArrowUpRight size={16} />
          </button>
          <button
            ref={menu}
            className="menu-toggle round"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        inert={!open}
        className={"mobile-nav" + (open ? " is-open" : "")}
      >
        <div>
          {links}
          <button
            className="button"
            onClick={() => {
              setOpen(false);
              book();
            }}
          >
            Book Appointment <ArrowUpRight size={16} />
          </button>
        </div>
      </nav>
    </header>
  );
}
