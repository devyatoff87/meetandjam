"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { mainNavItems } from "../../features/events/constants";
import { MainNavLink } from "./main.nav.link";
import { AuthMenu } from "../../features/auth/components/auth.menu";
import { useMe } from "../../features/auth/hooks/use.me";

export function Header() {
  const { data: me, isLoading } = useMe();
  const isMe = me ? true : false;
  return (
    <header className="mb-4 bg-blue-50">
      <div className="container mx-auto py-8">
        <div className="flex justify-between">
          <Link href="/events">Logo</Link>
          <div className="flex gap-8">
            <Link href="#">About project</Link>
            <Link href="#">Friends</Link>
            {isMe ? (
              <>
                <AuthMenu
                  me={me}
                  triggerComponent={
                    <Link href="#" className="flex items-center gap-1">
                      <User />
                    </Link>
                  }
                />
              </>
            ) : (
              <Link href="/login">Login</Link>
            )}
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
