"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ApiError } from "@/lib/api/errors";
import { EventFormValues, eventSchema } from "@/features/events/event.schema";
import { useCreateEvent } from "@/features/events/hooks/use.create.event";
import { EventForm } from "@/features/events/components/event.form";
import { useRouter } from "next/navigation";
export function CreateEventForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: "",
      description: "",
      address: "",
      startsAt: "",
      category: "jam",
      city: "",
    },
  });

  const mutation = useCreateEvent();

  const onSubmit = (values: EventFormValues) => {
    mutation.mutate(values);
  };

  const error = mutation.error;
  const errorMessage =
    error instanceof ApiError ? error.message : error ? "Something went wrong" : null;

  const router = useRouter();

  function onCancel() {
    router.back();
  }

  const form = {
    register,
    errors,
    submitHandle: handleSubmit(onSubmit),
    isPending: mutation.isPending,
    errorMessage,
  };

  return (
    <EventForm
      cancelFn={onCancel}
      form={form}
      submitLabel="Create event"
      pendingLabel="Creating..."
    />
  );
}
