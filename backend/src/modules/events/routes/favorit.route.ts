import { FastifyPluginAsync } from "fastify";
import { eventIdSchema, favoriteResponseSchema } from "../events.schemas";
import { EventsService } from "../events.services";
import { sendBusinessError } from "../../../helpers/errors";
import z from "zod";

export const favoriteRoute: FastifyPluginAsync = async (app) => {
  const eventsService = new EventsService();

  app.get<{ Params: z.infer<typeof eventIdSchema> }>(
    "/:eventId/favorite",
    {
      preHandler: [app.authenticate],
      schema: {
        params: eventIdSchema,
        response: { 200: favoriteResponseSchema },
      },
    },
    async (request, reply) => {
      try {
        const result = await eventsService.getFavorite(
          request.params.eventId,
          request.user.sub,
        );
        return reply.code(200).send(result);
      } catch (error: any) {
        return sendBusinessError(
          reply,
          error.status || 500,
          error.message,
          error.code,
        );
      }
    },
  );

  app.post<{ Params: z.infer<typeof eventIdSchema> }>(
    "/:eventId/favorite",
    {
      preHandler: [app.authenticate],
      schema: {
        params: eventIdSchema,
        response: { 200: favoriteResponseSchema },
      },
    },
    async (request, reply) => {
      try {
        const result = await eventsService.addFavorite(
          request.params.eventId,
          request.user.sub,
        );
        return reply.code(200).send(result);
      } catch (error: any) {
        return sendBusinessError(
          reply,
          error.status || 500,
          error.message,
          error.code,
        );
      }
    },
  );

  app.delete<{ Params: z.infer<typeof eventIdSchema> }>(
    "/:eventId/favorite",
    {
      preHandler: [app.authenticate],
      schema: {
        params: eventIdSchema,
        response: { 200: favoriteResponseSchema },
      },
    },
    async (request, reply) => {
      try {
        const result = await eventsService.removeFavorite(
          request.params.eventId,
          request.user.sub,
        );
        return reply.code(200).send(result);
      } catch (error: any) {
        return sendBusinessError(
          reply,
          error.status || 500,
          error.message,
          error.code,
        );
      }
    },
  );
};
