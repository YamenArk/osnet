import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('auth_users') // جدول جديد للتسجيل
export class AuthUser {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string; // رح نخزنها مشفرة لاحقاً

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  created_at: Date;
}