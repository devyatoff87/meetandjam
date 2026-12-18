"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ReactNode } from "react";
import Link from "next/link";
import { useLogout } from "../hooks/use.logout";
import { Me } from "@/lib/api/types";

type AuthMenuProps = {
  triggerComponent: ReactNode;
  children?: ReactNode;
  me: Me | undefined;
};

export function AuthMenu({ triggerComponent, me }: AuthMenuProps) {
  const logоutFn = useLogout();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>{triggerComponent}</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>{me?.name}</DropdownMenuLabel>
        <DropdownMenuSeparator></DropdownMenuSeparator>
        <DropdownMenuItem asChild>
          <Link href="/me">My account</Link>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={logоutFn}>
          <Link href="#">Logout</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
