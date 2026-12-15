import z from "zod";
import { CATEGORY_SLUGS } from "../../types/categories";

// ===== FIELD SCHEMAS =====

const uuidField = z
  .uuid({ message: "Invalid UUID format" })
  .meta({ example: "3fa85f64-5717-4562-b3fc-2c963f66afa6" });

const categorySchema = z.enum(CATEGORY_SLUGS).meta({ example: "jam" });

const titleSchema = z
  .string({ message: "Title is required" })
  .trim()
  .min(8, { message: "Title must be at least 8 characters" })
  .max(128, { message: "Title must not exceed 128 characters" })
  .meta({ example: "Jazz evening in the center" });

const descriptionSchema = z
  .string({ message: "Description is required" })
  .trim()
  .min(8, { message: "Description must be at least 8 characters" })
  .max(1024, { message: "Description must not exceed 1024 characters" })
  .meta({ example: "Live jazz with local musicians. Cozy atmosphere." });

const maxParticipantsSchema = z
  .number({ message: "Max participants must be a number" })
  .int({ message: "Max participants must be an integer" })
  .max(255, { message: "Max participants must not exceed 255" })
  .positive({ message: "Max participants must be positive" })
  .optional()
  .meta({ example: 50 });

const addressSchema = z
  .string({ message: "Address is required" })
  .trim()
  .min(4, { message: "Address must be at least 4 characters" })
  .max(64, { message: "Address must not exceed 64 characters" })
  .meta({ example: "Bergmannstr. 10" });

const citySchema = z
  .string({ message: "City is required" })
  .trim()
  .min(2, { message: "City must be at least 2 characters" })
  .max(64, { message: "City must not exceed 64 characters" })
  .meta({ example: "Berlin" });

const contactInfoSchema = z
  .string()
  .trim()
  .max(255, { message: "Contact info must not exceed 255 characters" })
  .optional()
  .meta({ example: "telegram: @jazz_organizer" });

const startsAtSchema = z
  .string()
  .refine((value) => !Number.isNaN(new Date(value).getDate()), {
    message: "Begin time must be a valid ISO date: YYYY-MM-DD",
  })
  .transform((value) => new Date(value))
  .meta({ example: "2026-09-15T19:00:00+02:00" });

const entryPriceSchema = z
  .number({ message: "Entry price must be a number" })
  .max(255, { message: "Entry price must not exceed 255" })
  .optional()
  .meta({ example: 10 });

const isDonationBasedSchema = z
  .boolean()
  .default(false)
  .meta({ example: false });

const donationInfoSchema = z
  .string()
  .optional()
  .meta({ example: "Minimum donation: 5 EUR" });

const dateFilterSchema = z
  .string()
  .trim()
  .refine((value) => !Number.isNaN(new Date(value).getTime()), {
    message: "Invalid date format, expected YYYY-MM-DD or ISO string",
  })
  .optional();

// ===== PARAMS SCHEMAS =====

export const eventIdSchema = z.object({
  eventId: uuidField,
});

export const userIdSchema = z.object({
  userId: uuidField,
});

// ===== QUERY SCHEMAS =====

export const allEventsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1).meta({ example: 1 }),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(50)
    .default(10)
    .meta({ example: 10 }),
  search: z.string().optional().default("").meta({ example: "jazz" }),
  category: categorySchema.optional(),
  city: citySchema.optional(),
  dateFrom: dateFilterSchema.meta({ example: "2026-11-30" }),
  dateTo: dateFilterSchema.meta({ example: "2026-11-30" }),
});

// ===== BODY SCHEMAS =====

export const createEventSchema = z.object({
  title: titleSchema,
  description: descriptionSchema,
  maxParticipants: maxParticipantsSchema,
  address: addressSchema,
  contactInfo: contactInfoSchema,
  startsAt: startsAtSchema,
  entryPrice: entryPriceSchema,
  isDonationBased: isDonationBasedSchema.optional(),
  donationInfo: donationInfoSchema,
  category: categorySchema,
  city: citySchema,
});

export const updateEventSchema = z.object({
  title: titleSchema.optional(),
  description: descriptionSchema.optional(),
  maxParticipants: maxParticipantsSchema,
  address: addressSchema.optional(),
  contactInfo: contactInfoSchema,
  startsAt: startsAtSchema.optional(),
  entryPrice: entryPriceSchema,
  isDonationBased: isDonationBasedSchema.optional(),
  donationInfo: donationInfoSchema,
  category: categorySchema.optional(),
  city: citySchema.optional(),
});

export const joinEventSchema = z.object({
  eventId: uuidField,
  note: z
    .string()
    .trim()
    .min(2, { message: "Note must be at least 2 characters" })
    .max(64, { message: "Note must not exceed 64 characters" }),
});

// ===== RESPONSE SCHEMAS =====

export const membershipResponseSchema = z.object({
  isJoined: z.boolean(),
});

export const eventResponseSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  maxParticipants: z.number().nullable(),
  contactInfo: z.string().nullable(),
  entryPrice: z.number().nullable(),
  isDonationBased: z.boolean(),
  donationInfo: z.string().nullable(),
  address: z.string(),
  startsAt: z.string(),
  category: z.enum(CATEGORY_SLUGS).nullable(),
  ownerId: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  city: z.string(),
});

export const eventsListResponseSchema = z.object({
  events: z.array(eventResponseSchema),
  total: z.number(),
  page: z.number(),
  limit: z.number(),
  totalPages: z.number(),
});

export const participantResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  joinedAt: z.string(),
  note: z.string().max(64).nullable(),
});

export const participantsListResponseSchema = z.array(
  participantResponseSchema,
);

export const leaveResponseSchema = z.object({
  message: z.string(),
});

export const noDataResponseSchema = z.null();

export const joinedEventsResponseSchema = z.array(eventResponseSchema);

export const joinResponseSchema = z.object({
  id: z.string(),
  eventId: z.string(),
  userId: z.string(),
  joinedAt: z.string(),
});

export const favoriteResponseSchema = z.object({ isFavorite: z.boolean() });
export const favoritesListResponseSchema = z.array(eventResponseSchema);
