"use client";

import Image from "next/image";
import { useState } from "react";

const navLinks = ["Shopping", "About", "Stories"];

export function SiteHeader() {
  const [bannerOpen, setBannerOpen] = useState(true);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      {bannerOpen && (
        <div className="relative flex items-center justify-center bg-banner px-10 py-3">
          <p className="text-center font-mono text-[12px] uppercase leading-[16.2px] text-banner-ink sm:text-[14px]">
            free shipping on u.s orders over $50
          </p>
          <button
            type="button"
            onClick={() => setBannerOpen(false)}
            aria-label="Close banner"
            className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full p-0.5 transition-opacity hover:opacity-60"
          >
            <Image src="/icons/close.svg" alt="" width={16} height={16} />
          </button>
        </div>
      )}

      <nav className="relative flex items-center justify-between px-5 py-4 sm:px-10">
        <ul className="hidden items-center gap-8 text-[16px] leading-[1.4] tracking-[0.2px] text-white md:flex">
          {navLinks.map((label) => (
            <li key={label}>
              <a href="#" className="transition-opacity hover:opacity-70">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#"
          aria-label="HOTTO home"
          className="md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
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
          <label className="flex h-full min-w-0 flex-1 items-center gap-2 rounded-full bg-field p-2 max-md:hidden">
            <Image src="/icons/search.svg" alt="" width={20} height={20} />
            <span className="sr-only">Search</span>
            <input
              type="search"
              placeholder="Search.."
              className="w-full min-w-0 bg-transparent text-[16px] font-medium leading-[1.2] text-ink outline-none placeholder:text-placeholder"
            />
          </label>
          <IconButton icon="/icons/search.svg" label="Search" className="md:hidden" />
          <IconButton icon="/icons/shopping-bag.svg" label="Cart" />
          <IconButton icon="/icons/user.svg" label="Account" />
        </div>
      </nav>
    </header>
  );
}

function IconButton({ icon, label, className = "" }: { icon: string; label: string; className?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`flex aspect-square h-full items-center justify-center rounded-full bg-field transition-colors hover:bg-pebble ${className}`}
    >
      <Image src={icon} alt="" width={20} height={20} />
    </button>
  );
}
