import { Entity, ObjectIdColumn, Column } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity()
export class Vehicule {
  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  Brand: string;

  @Column()
  Model: number;

  @Column()
  Year: number;
  @Column()
  PricePerDay: number;
  @Column()
  Available: boolean;
}
