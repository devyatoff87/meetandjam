"use client";

import Link from "next/link";
import { User, Plus, Key } from "lucide-react";
import { mainNavItems } from "../../features/events/constants";
import { MainNavLink } from "./main.nav.link";

export function Header() {
  return (
    <header className="mb-4 bg-blue-50">
      <div className="container mx-auto py-8">
        <div className="flex justify-between">
          <Link href="/events">Logo</Link>
          <div className="flex gap-8">
            <Link className="flex" href="/events/create">
              <span className="inline-block">Create event</span>
              <Plus className="ml-1 w-4" />
            </Link>
            <Link href="">
              <User></User>
            </Link>
          </div>
        </div>
        <div className="mt-12 flex justify-center gap-8">
          {mainNavItems.map((itm, i) => {
            return <MainNavLink key={i + itm.path} navItem={itm} />;
          })}
        </div>
      </div>
    </header>
  );
}
