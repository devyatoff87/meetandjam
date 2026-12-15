"use client";

import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, User, Plus } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="mb-4 h-50 bg-green-100">
      <div className="container mx-auto py-8">
        <div className="flex justify-between">
          <Link href="/events">Logo</Link>
          <div className="flex gap-8">
            <Link className="flex" href="/events/create">
              <span className="inline-block">Create event</span>
              <Plus className="ml-1 w-4" />
            </Link>
            <DropdownMenu open={open} onOpenChange={setOpen}>
              <DropdownMenuTrigger>
                <Link href="#" className="flex items-center gap-1">
                  Events
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                  />
                </Link>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href="/events">All events</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/events/favourits">Saved favourits</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/events/my">Created events</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/events/joined">Joined Events</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Link href="">
              <User></User>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
