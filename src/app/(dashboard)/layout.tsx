"use client";

import { usePathname } from "next/navigation";
import { MobileNav } from "@/components/layout/mobile-nav";

const NAV_ROUTES = ["/", "/transactions", "/scan"];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const showNav = NAV_ROUTES.includes(pathname);

  return (
    <div className="app-frame">
      <main className={`${showNav ? "pb-24" : ""} min-h-screen`}>{children}</main>
      <MobileNav />
    </div>
  );
}
