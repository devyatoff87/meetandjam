import { AppDataSource } from "../../db/data-source";
import { Category } from "../../db/entities/category.entity";
import { Event } from "../../db/entities/event.entity";
import { EventParticipant } from "../../db/entities/participant.entity";
import { CategorySlug } from "../../types/categories";
import { EventResponse } from "../../types/event";
import {
  checkAdminship,
  checkEventOwnership,
} from "../../helpers/check.credentials";
import { Favorite } from '../../db/entities/favorits.entity';

const eventErrors = {
  eventNotFound: {
    status: 404,
    code: "EVENT_NOT_FOUND",
    message: "Event not found",
  },
  categoryNotFound: {
    status: 404,
    code: "CATEGORY_NOT_FOUND",
    message: "Category not found",
  },
  accessDenied: {
    status: 403,
    code: "FORBIDDEN",
    message: "You don't have access for this operation",
  },
  alreadyJoined: {
    status: 409,
    code: "ALREADY_JOINED",
    message: "You have already joined this event",
  },
  notJoined: {
    status: 409,
    code: "NOT_JOINED",
    message: "You haven't joined this event before",
  },
  eventFull: {
    status: 409,
    code: "EVENT_FULL",
    message: "Event is full",
  },
} as const;

export class EventsService {
  async getMembership(eventId: string, userId: string) {
    const event = await this.eventRepository.findOne({
      where: { id: eventId },
      select: ["id"],
    });

    if (!event) throw eventErrors.eventNotFound;

    const participant = await this.participantRepository.findOne({
      where: { eventId, userId },
      select: ["id"],
    });

    return { isJoined: Boolean(participant) };
  }
  private eventRepository = AppDataSource.getRepository(Event);
  private participantRepository = AppDataSource.getRepository(EventParticipant);
  private categoryRepository = AppDataSource.getRepository(Category);
  private favoriteRepository = AppDataSource.getRepository(Favorite);

  private toResponse(event: Event): EventResponse {
    return {
      id: event.id,
      title: event.title,
      description: event.description,
      maxParticipants: event.maxParticipants ?? null,
      contactInfo: event.contactInfo ?? null,
      entryPrice: event.entryPrice ?? null,
      isDonationBased: event.isDonationBased ?? false,
      donationInfo: event.donationInfo ?? null,
      address: event.address,
      startsAt: event.startsAt.toISOString(),
      category: (event.category?.slug as CategorySlug) ?? null,
      ownerId: event.ownerId,
      createdAt: event.createdAt.toISOString(),
      updatedAt: event.updatedAt.toISOString(),
      city: event.city,
    };
  }

  async create(data: any, ownerId: string) {
    const { category, ...rest } = data;

    const found = await this.categoryRepository.findOne({
      where: { slug: category },
    });
    if (!found) throw eventErrors.categoryNotFound;

    return this.eventRepository.manager.transaction(async (manager) => {
      const event = manager.create(Event, {
        ...rest,
        categoryId: found.id,
        ownerId,
      });
      const saved = await manager.save(event);

      await manager.save(EventParticipant, {
        eventId: saved.id,
        userId: ownerId,
        note: "Organizer",
      });

      const full = await manager.findOne(Event, {
        where: { id: saved.id },
        relations: ["category"],
      });
      if (!full) throw eventErrors.eventNotFound;

      return this.toResponse(full);
    });
  }

  async findAll(options: {
    limit: number;
    page: number;
    search?: string;
    category?: CategorySlug;
    city?: string;
    dateFrom?: string;
    dateTo?: string;
  }) {
    const {
      limit,
      page,
      search = "",
      category,
      city,
      dateFrom,
      dateTo,
    } = options;
    const skip = (page - 1) * limit;
    const query = this.eventRepository
      .createQueryBuilder("event")
      .leftJoinAndSelect("event.category", "category");

    if (category) {
      query.andWhere("category.slug = :category", { category });
    }

    if (search) {
      query.andWhere(
        "(event.title ILIKE :search OR event.description ILIKE :search OR event.address ILIKE :search)",
        { search: `%${search}%` },
      );
    }

    if (city) {
      query.andWhere("event.city ILIKE :city", { city: `%${city}%` });
    }

    if (dateFrom) {
      const startBoundary = new Date(`${dateFrom}T00:00:00.000`);
      if (!Number.isNaN(startBoundary.getTime())) {
        query.andWhere("event.startsAt >= :dateFrom", {
          dateFrom: startBoundary.toISOString(),
        });
      }
    }

    if (dateTo) {
      const endBoundary = new Date(`${dateTo}T23:59:59.999`);
      if (!Number.isNaN(endBoundary.getTime())) {
        query.andWhere("event.startsAt <= :dateTo", {
          dateTo: endBoundary.toISOString(),
        });
      }
    }

    const [events, total] = await query
      .orderBy("event.startsAt", "ASC")
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return {
      events: events.map((e) => this.toResponse(e)),
      total,
      page,
      city,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string, userId: string) {
    const full = await this.eventRepository.findOne({
      where: { id },
      relations: ["category"],
    });

    if (!full) throw eventErrors.eventNotFound;

    return this.toResponse(full);
  }

  async update(id: string, userId: string, data: any) {
    const { event, isOwner } = await checkEventOwnership(id, userId);

    if (!event) throw eventErrors.eventNotFound;
    if (!isOwner) throw eventErrors.accessDenied;

    const { category, ...rest } = data;

    if (category) {
      const found = await this.categoryRepository.findOne({
        where: { slug: category },
      });

      if (!found) {
        throw eventErrors.categoryNotFound;
      }

      event.categoryId = found.id;
    }

    const saved = await this.eventRepository.save({
      ...event,
      ...rest,
    });

    const full = await this.eventRepository.findOne({
      where: { id: saved.id },
      relations: ["category"],
    });

    if (!full) throw eventErrors.eventNotFound;

    return this.toResponse(full);
  }

  async deleteAll(userId: string) {
    const isAdmin = await checkAdminship(userId);

    if (!isAdmin) throw eventErrors.accessDenied;

    await this.eventRepository
      .createQueryBuilder()
      .delete()
      .from(Event)
      .execute();
  }

  async delete(id: string, userId: string) {
    const { event, isOwner, isAdmin } = await checkEventOwnership(id, userId);

    if (!event) throw eventErrors.eventNotFound;
    if (!isOwner && !isAdmin) throw eventErrors.accessDenied;

    event && (await this.eventRepository.remove(event));
  }

  async joinEvent(
    eventId: string,
    userId: string,
    operation: "join" | "leave",
    note?: string,
  ) {
    const event = await this.eventRepository.findOne({
      where: { id: eventId },
    });

    if (!event) throw eventErrors.eventNotFound;

    const joinedToEvent = await this.participantRepository.findOne({
      where: { eventId, userId },
    });

    if (operation === "join") {
      if (joinedToEvent) throw eventErrors.alreadyJoined;

      const count = await this.participantRepository.count({
        where: { eventId },
      });

      if (event.maxParticipants && count >= event.maxParticipants) {
        throw eventErrors.eventFull;
      }

      const saved = await this.participantRepository.save({
        eventId,
        userId,
        note: note ?? null,
      });

      return {
        id: saved.id,
        eventId: saved.eventId,
        userId: saved.userId,
        joinedAt: saved.joinedAt.toISOString(),
      };
    }

    if (!joinedToEvent) throw eventErrors.notJoined;

    await this.participantRepository.delete({ eventId, userId });

    return { message: "Successfully left the event" };
  }

  async getAllByUser(
    userId: string,
    options: { page?: number; limit?: number; search?: string },
  ) {
    const { limit = 10, page = 1, search = "" } = options;
    const skip = (page - 1) * limit;

    const query = this.eventRepository
      .createQueryBuilder("event")
      .leftJoinAndSelect("event.category", "category")
      .where("event.ownerId = :userId", { userId });

    if (search) {
      query.andWhere(
        "event.title ILIKE :search OR event.description ILIKE :search OR event.address ILIKE :search",
        { search: `%${search}%` },
      );
    }

    const [events, total] = await query
      .orderBy("event.startsAt", "ASC")
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return {
      events: events.map((e) => this.toResponse(e)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findParticipants(eventId: string) {
    const event = await this.eventRepository.findOne({
      where: { id: eventId },
    });

    if (!event) {
      throw eventErrors.eventNotFound;
    }

    const participants = await this.participantRepository.find({
      where: { eventId },
      relations: ["user"],
    });
    return participants.map((p) => ({
      id: p.user.id,
      name: p.user.name,
      email: p.user.email,
      joinedAt: p.joinedAt.toISOString(),
      note: p.note ?? null,
    }));
  }

  async findParticipations(userId: string) {
    const participations = await this.participantRepository.find({
      where: { userId },
      relations: ["event", "event.category"],
      order: { joinedAt: "DESC" },
    });
    return participations.map((p) => this.toResponse(p.event));
  }

  async addFavorite(eventId: string, userId: string) {
    const event = await this.eventRepository.findOne({
      where: { id: eventId },
      select: ["id"],
    });

    if (!event) throw eventErrors.eventNotFound;

    const existing = await this.favoriteRepository.findOne({
      where: { eventId, userId },
    });

    if (!existing) {
      await this.favoriteRepository.save({ eventId, userId });
    }

    return { isFavorite: true };
  }

  async removeFavorite(eventId: string, userId: string) {
    await this.favoriteRepository.delete({ eventId, userId });

    return { isFavorite: false };
  }

  async getFavorite(eventId: string, userId: string) {
    const event = await this.eventRepository.findOne({
      where: { id: eventId },
      select: ["id"],
    });

    if (!event) throw eventErrors.eventNotFound;

    const existing = await this.favoriteRepository.findOne({
      where: { eventId, userId },
      select: ["id"],
    });

    return { isFavorite: Boolean(existing) };
  }

  async findFavorites(userId: string) {
    const favorites = await this.favoriteRepository.find({
      where: { userId },
      relations: ["event", "event.category"],
      order: { createdAt: "DESC" },
    });

    return favorites.map((f) => this.toResponse(f.event));
  }
}
