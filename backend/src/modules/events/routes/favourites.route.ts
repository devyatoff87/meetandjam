import { FastifyPluginAsync } from "fastify";
import { favoritesListResponseSchema } from "../events.schemas";
import { EventsService } from "../events.services";
import { sendBusinessError } from "../../../helpers/errors";

export const favoritesRoute: FastifyPluginAsync = async (app) => {
  const eventsService = new EventsService();

  app.get(
    "/favorites",
    {
      preHandler: [app.authenticate],
      schema: {
        response: { 200: favoritesListResponseSchema },
      },
    },
    async (request, reply) => {
      try {
        const result = await eventsService.findFavorites(request.user.sub);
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
