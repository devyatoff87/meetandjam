"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MainNavItem } from "../../features/events/types";
import { Plus } from "lucide-react";

export function MainNavLink({ navItem }: { navItem: MainNavItem }) {
  const pathName = usePathname();
  const isActive = pathName === navItem.path;
  return (
    <Link
      className={`${isActive ? "text-blue-600 underline" : ""}`}

      href={navItem.path}
    >
      {navItem.label === "Create event" ? (
        <div className="flex gap-1">
          <Plus className="w-4" /> <span>{navItem.label}</span>
        </div>
      ) : (
        navItem.label
      )}
    </Link>
  );
}
