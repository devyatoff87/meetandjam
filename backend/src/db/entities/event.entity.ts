import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  ManyToMany,
  JoinTable,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { EventParticipant } from "./participant.entity";
import { User } from "./user.entity";
import { Tag } from "./tag.entity";
import { Category } from "./category.entity";

@Entity("events")
export class Event {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 255 })
  title!: string;

  @Column({ type: "text" })
  description!: string;

  @Column({ type: "int", nullable: true })
  maxParticipants!: number | null;

  @Column({ type: "text", nullable: true })
  contactInfo!: string | null;

  @Column({ type: "int", nullable: true })
  entryPrice!: number | null;

  @Column({ type: "boolean", default: false, nullable: true })
  isDonationBased!: boolean | null;

  @Column({ type: "text", nullable: true })
  donationInfo!: string | null;

  @Column({ type: "timestamptz" })
  startsAt!: Date;

  @ManyToOne(() => User, (user) => user.events, { onDelete: "CASCADE" })
  owner!: User;

  @Column({ type: "uuid" })
  ownerId!: string;

  @OneToMany(() => EventParticipant, (participant) => participant.event)
  participants!: EventParticipant[];

  @ManyToMany(() => Tag, (tag) => tag.events)
  @JoinTable({
    name: "event_tags",
    joinColumn: { name: "eventId", referencedColumnName: "id" },
    inverseJoinColumn: { name: "tagId", referencedColumnName: "id" },
  })
  tags!: Tag[];

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;

  @ManyToOne(() => Category, { onDelete: "SET NULL" })
  category!: Category;

  @Column({ type: "uuid", nullable: true })
  categoryId!: string | null;

  @Column({ type: "varchar", length: 64 })
  city!: string;

  @Column({ type: "varchar", length: 64 })
  address!: string;
}
