"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function BackButton() {
  const router = useRouter();
  function handleBack() {
    if (window.history.length > 2) {
      router.back();
    } else {
      router.push("/events");
    }
  }
  return (
    <div>
      <Button variant="outline" onClick={handleBack}>
        <ArrowLeft />
        Back
      </Button>
    </div>
  );
}
