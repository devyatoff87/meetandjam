"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { EventFormValues } from "@/features/events/event.schema";
import { Textarea } from "@/components/ui/textarea";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import { categories } from "../constants";
import { Check, X } from "lucide-react";

type EventFormProps = {
  form: {
    register: UseFormRegister<EventFormValues>;
    errors: FieldErrors<EventFormValues>;
    submitHandle: () => Promise<void>;
    isPending: boolean;
    errorMessage: string | null;
  };
  submitLabel: string;
  pendingLabel: string;
  cancelFn: () => void;
};

export function EventForm({ form, submitLabel, pendingLabel, cancelFn }: EventFormProps) {
  const { register, errors, submitHandle, isPending, errorMessage } = form;
  return (
    <form onSubmit={submitHandle} noValidate className="space-y-4">
      <Field className="mb-6">
        <FieldLabel htmlFor="title">Title</FieldLabel>
        <Input id="title" {...register("title")} />
        <FieldError errors={[errors.title]} />
      </Field>

      <Field className="mb-6">
        <FieldLabel htmlFor="description">Description</FieldLabel>
        <Textarea className="max-h-96" id="description" {...register("description")} />
        <FieldError errors={[errors.description]} />
      </Field>

      <div className="mw-100 mb-6 flex gap-5">
        <Field>
          <FieldLabel htmlFor="category">Category</FieldLabel>
          <select
            id="category"
            {...register("category")}
            className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm"
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
          <FieldError errors={[errors.category]} />
        </Field>

        <Field>
          <FieldLabel htmlFor="address">Address</FieldLabel>
          <Input id="address" {...register("address")} />
          <FieldError errors={[errors.address]} />
        </Field>
      </div>
      <div className="mw-100 mb-6 flex gap-5">
        <Field>
          <FieldLabel htmlFor="city">City</FieldLabel>
          <Input id="city" {...register("city")} />
          <FieldError errors={[errors.city]} />
        </Field>

        <Field>
          <FieldLabel htmlFor="startsAt">Date and beginning time</FieldLabel>
          <Input id="startsAt" type="datetime-local" {...register("startsAt")} />
          <FieldError errors={[errors.startsAt]} />
        </Field>
      </div>
      <div className="mw-100 mb-9 flex gap-5">
        {" "}
        <Field>
          <FieldLabel htmlFor="startsAt">
            Contacts <span className="text-gray-500">(optional)</span>
          </FieldLabel>
          <Input id="contancts" type="text" {...register("contactInfo")} />
          <FieldError errors={[errors.contactInfo]} />
        </Field>
        <Field>
          <FieldLabel htmlFor="startsAt">
            Entry price / Donation <span className="text-gray-500">(optional)</span>
          </FieldLabel>
          <Input id="donation" type="text" {...register("donationInfo")} />
          <FieldError errors={[errors.donationInfo]} />
        </Field>
      </div>

      {errorMessage && <p className="text-sm text-destructive">{errorMessage}</p>}
      <div className="mw-100 flex gap-5">
        <Field>
          <Button type="submit" size={"lg"} disabled={isPending}>
            {isPending ? pendingLabel : submitLabel} <Check />
          </Button>
        </Field>
        <Field>
          <Button onClick={cancelFn} size={"lg"} type="button">
            Cancel <X />
          </Button>
        </Field>
      </div>
    </form>
  );
}
