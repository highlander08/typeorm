import { Entity, Column, PrimaryGeneratedColumn, Index, CreateDateColumn, UpdateDateColumn, AfterInsert, AfterUpdate } from 'typeorm';

export enum AuthStrategy {
  LOCAL = 'local',
  GOOGLE = 'google',
  FACEBOOK = 'facebook',
}

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  username: string;

  @Column({ select: false })
  password: string;

  @Index()
  @Column({
    type: 'enum',
    enum: AuthStrategy,
    default: AuthStrategy.LOCAL,
  })
  authStrategy: AuthStrategy;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @AfterInsert()
  logInsert() {
    console.log(`User created with strategy: ${this.authStrategy}`);
  }

  @AfterUpdate()
  logUpdate() {
    console.log(`User updated. Strategy: ${this.authStrategy}`);
  }
}
