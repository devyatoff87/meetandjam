"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MainNavItem } from "../../features/events/types";

export function MainNavLink({ navItem }: { navItem: MainNavItem }) {
  const pathName = usePathname();
  const isActive = pathName === navItem.path;
  console.log(pathName, navItem.path);
  return (
    <Link
      className={`${isActive ? "text-blue-600 underline" : ""}`}

      href={navItem.path}
    >
      {navItem.label}
    </Link>
  );
}
