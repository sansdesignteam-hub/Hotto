"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast, useCartCount } from "@/lib/cart";
import { enquiry } from "@/lib/enquiry";

const navLinks = [
  { label: "Shopping", href: "#products" },
  { label: "About", href: "#feature" },
  { label: "Stories", href: "#wellness" },
];

/** Pencarian belum punya halaman hasil: arahkan ke deretan produk. */
function onSearch(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const q = new FormData(e.currentTarget).get("q")?.toString().trim();
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  if (q) toast(`Showing our products for “${q}”`);
}

export function SiteHeader() {
  const [bannerOpen, setBannerOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = useCartCount();
  const navRef = useRef<HTMLElement>(null);

  // Menu & pencarian mobile: Esc / klik di luar menutup dan fokus kembali ke tombolnya; menu mengunci scroll halaman.
  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const toggle = document.getElementById(menuOpen ? "menu-toggle" : "search-toggle");
    const close = (refocus: boolean) => {
      setMenuOpen(false);
      setSearchOpen(false);
      if (refocus) toggle?.focus();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    const root = document.documentElement;
    if (menuOpen) root.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      root.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  return (
    <header id="top" className="absolute inset-x-0 top-0 z-40">
      {bannerOpen && (
        <div className="relative flex items-center justify-center bg-banner px-10 py-3">
          <p className="text-center font-mono text-[12px] uppercase leading-[16.2px] text-banner-ink sm:text-[14px]">
            free shipping on u.s orders over $50
          </p>
          <button
            type="button"
            onClick={() => setBannerOpen(false)}
            aria-label="Close banner"
            className="press group absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-2.5 hover:opacity-60 sm:right-4"
          >
            <Image
              src="/icons/close.svg"
              alt=""
              width={16}
              height={16}
              className="transition-transform duration-300 group-hover:rotate-90"
            />
          </button>
        </div>
      )}

      <nav ref={navRef} className="relative flex items-center justify-between gap-3 px-5 py-4 sm:px-10">
        {/* Menu mobile: tombol hamburger → panel tautan meluncur turun */}
        <button
          id="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => {
            setMenuOpen((v) => !v);
            setSearchOpen(false);
          }}
          className="press flex size-12 shrink-0 flex-col items-center justify-center gap-[5px] rounded-full bg-white/15 backdrop-blur-[4px] hover:bg-white/25 md:hidden"
        >
          <span className={`menu-bar ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`menu-bar ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>

        <ul className="hidden items-center gap-8 text-[16px] leading-[1.4] tracking-[0.2px] text-white md:flex">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="press relative inline-block after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:opacity-70 hover:after:scale-x-100"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#top"
          aria-label="HOTTO home"
          className="press md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 hover:opacity-85"
        >
          <Image
            src="/images/logo.png"
            alt="HOTTO"
            width={142}
            height={44}
            className="h-[34px] w-auto sm:h-[43.68px]"
            loading="eager"
          />
        </a>

        <div className="flex h-12 items-center gap-0 rounded-full bg-white p-1.5 md:w-[222px]">
          <form
            role="search"
            onSubmit={onSearch}
            className="flex h-full min-w-0 flex-1 items-center gap-2 rounded-full bg-field p-2 transition-shadow focus-within:ring-2 focus-within:ring-lime max-md:hidden"
          >
            <label className="flex min-w-0 flex-1 items-center gap-2">
              <Image src="/icons/search.svg" alt="" width={20} height={20} />
              <span className="sr-only">Search</span>
              <input
                type="search"
                name="q"
                placeholder="Search.."
                className="w-full min-w-0 bg-transparent text-[16px] font-medium leading-[1.2] text-ink outline-none placeholder:text-placeholder"
              />
            </label>
          </form>
          <IconButton
            icon="/icons/search.svg"
            id="search-toggle"
            label="Search"
            className="md:hidden"
            expanded={searchOpen}
            onClick={() => {
              setSearchOpen((v) => !v);
              setMenuOpen(false);
            }}
          />
          <IconButton
            icon="/icons/shopping-bag.svg"
            label={cartCount ? `Cart, ${cartCount} item${cartCount > 1 ? "s" : ""}` : "Cart"}
            badge={cartCount}
            onClick={() =>
              toast(cartCount ? `${cartCount} item${cartCount > 1 ? "s" : ""} in your cart — checkout is coming soon` : "Your cart is empty")
            }
          />
          <IconButton icon="/icons/user.svg" label="Account" onClick={() => (window.location.href = enquiry("Account"))} />
        </div>

        {menuOpen && (
          <ul
            id="mobile-menu"
            className="drop-in absolute inset-x-5 top-full flex flex-col gap-1 rounded-[24px] bg-white p-2 text-[18px] font-medium text-ink shadow-lg sm:inset-x-10 md:hidden"
          >
            {navLinks.map(({ label, href }, i) => (
              <li key={label} className="drop-in" style={{ animationDelay: `${60 + i * 60}ms` }}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="press group flex items-center justify-between rounded-full px-5 py-3 hover:bg-field"
                >
                  {label}
                  <Image
                    src="/icons/chevron-dark.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* Pencarian mobile: muncul di bawah navbar saat ikon search ditekan */}
        {searchOpen && (
          <form
            role="search"
            onSubmit={(e) => {
              onSearch(e);
              setSearchOpen(false);
            }}
            className="drop-in absolute inset-x-5 top-full flex h-12 items-center gap-2 rounded-full bg-white p-1.5 sm:inset-x-10 md:hidden"
          >
            <label className="flex h-full min-w-0 flex-1 items-center gap-2 rounded-full bg-field px-3">
              <Image src="/icons/search.svg" alt="" width={20} height={20} />
              <span className="sr-only">Search</span>
              <input
                type="search"
                name="q"
                autoFocus
                placeholder="Search.."
                className="w-full min-w-0 bg-transparent text-[16px] font-medium leading-[1.2] text-ink outline-none placeholder:text-placeholder"
              />
            </label>
            <button
              type="submit"
              className="press h-full rounded-full bg-btn-dark px-4 text-[14px] font-medium text-white hover:bg-ink"
            >
              Search
            </button>
          </form>
        )}
      </nav>
    </header>
  );
}

function IconButton({
  id,
  icon,
  label,
  className = "",
  badge = 0,
  expanded,
  onClick,
}: {
  id?: string;
  icon: string;
  label: string;
  className?: string;
  badge?: number;
  expanded?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      id={id}
      type="button"
      aria-label={label}
      aria-expanded={expanded}
      onClick={onClick}
      className={`press group relative flex aspect-square h-full items-center justify-center rounded-full bg-field hover:bg-pebble ${className}`}
    >
      <Image
        src={icon}
        alt=""
        width={20}
        height={20}
        className="transition-transform duration-300 ease-(--ease-out-expo) group-hover:-translate-y-0.5"
      />
      {badge > 0 && (
        <span
          key={badge}
          aria-hidden
          className="cart-bump absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-lime px-1 text-[11px] font-semibold leading-none text-forest"
        >
          {badge}
        </span>
      )}
    </button>
  );
}
