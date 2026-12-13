"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";

export function isRouteActive(pathname, href) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNavLink({ item }) {
  const pathname = usePathname();
  const active = isRouteActive(pathname, item.href);

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`relative whitespace-nowrap py-4 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:text-blue-600 ${
        active
          ? "text-blue-600 after:absolute after:bottom-2 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-blue-600"
          : "text-slate-600"
      }`}
    >
      {item.title}
    </Link>
  );
}

export function MobileNavLink({ item }) {
  const pathname = usePathname();
  const active = isRouteActive(pathname, item.href);

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`rounded-lg border-l-2 px-4 py-3 text-[14px] font-semibold transition ${
        active
          ? "border-blue-600 bg-blue-50 text-blue-700"
          : "border-transparent text-slate-700 hover:bg-blue-50 hover:text-blue-600"
      }`}
    >
      {item.title}
    </Link>
  );
}

export function FooterNavLink({ item }) {
  const pathname = usePathname();
  const active = isRouteActive(pathname, item.href);

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`w-fit text-[13px] transition-colors ${
        active ? "font-bold text-cyan-400" : "text-slate-400 hover:text-cyan-400"
      }`}
    >
      {item.title}
    </Link>
  );
}

export function ActiveServiceLink({ href, children, className = "" }) {
  const pathname = usePathname();
  const active = isRouteActive(pathname, href);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${className} ${active ? "bg-blue-50 text-blue-700" : ""}`}
    >
      {children}
    </Link>
  );
}

export function DesktopServicesSummary() {
  const pathname = usePathname();
  const active = pathname === "/services" || pathname.startsWith("/services/");

  return (
    <summary
      aria-current={active ? "page" : undefined}
      className={`relative flex cursor-pointer list-none items-center gap-1.5 py-4 text-[13px] font-semibold transition-colors [&::-webkit-details-marker]:hidden ${
        active
          ? "text-blue-600 after:absolute after:bottom-2 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-blue-600"
          : "text-slate-600 hover:text-blue-600"
      }`}
    >
      Services
      <ChevronDown
        size={16}
        className="transition-transform duration-300 group-open/services:rotate-180"
      />
    </summary>
  );
}

export function MobileServicesSummary() {
  const pathname = usePathname();
  const active = pathname === "/services" || pathname.startsWith("/services/");

  return (
    <summary
      aria-current={active ? "page" : undefined}
      className={`flex cursor-pointer list-none items-center justify-between rounded-lg border-l-2 px-4 py-3 text-[14px] font-semibold transition [&::-webkit-details-marker]:hidden ${
        active
          ? "border-blue-600 bg-blue-50 text-blue-700"
          : "border-transparent text-slate-700 hover:bg-blue-50 hover:text-blue-600"
      }`}
    >
      Services
      <ChevronDown
        size={18}
        className="transition-transform group-open/mobile-services:rotate-180"
      />
    </summary>
  );
}
