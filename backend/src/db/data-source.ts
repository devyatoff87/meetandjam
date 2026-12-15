import { DataSource } from "typeorm";
import { env } from "../config/env";
import { User } from "./entities/user.entity";
import { Event } from "./entities/event.entity";
import { EventParticipant } from "./entities/participant.entity";
import { Tag } from "./entities/tag.entity";
import { Category } from "./entities/category.entity";
import { Favorite } from "./entities/favorits.entity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: env.dbHost,
  port: env.dbPort,
  username: env.dbUser,
  password: env.dbPassword,
  database: env.dbName,

  connectTimeoutMS: 5000,

  synchronize: false,
  logging: false,
  entities: [User, Event, EventParticipant, Tag, Category, Favorite],
  migrations: ["src/db/migrations/**/*.ts"],
});
