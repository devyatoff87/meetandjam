"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

type NavVariants = "/events/" | "/events/my" | "/events/joined" | "/events/created";

export function BackButton({
  navVariant = "/events/",
  buttonLabel,
}: {
  navVariant: NavVariants;
  buttonLabel: string;
}) {
  const router = useRouter();

  return (
    <div>
      <Button
        variant="outline"
        onClick={() => {
          router.push(navVariant);
        }}
      >
        <ArrowLeft /> {buttonLabel ? buttonLabel : "Back"}
      </Button>
    </div>
  );
}
