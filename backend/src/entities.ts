import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn, JoinColumn } from 'typeorm';

/**
 * Сущность Пользователя
 */
@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password_hash!: string;

  @Column({ default: 'user' })
  role!: string; // 'user' или 'admin'

  @Column({ nullable: true })
  age?: number;

  @CreateDateColumn()
  created_at!: Date;

  @OneToMany(() => PriceChange, (priceChange) => priceChange.user)
  priceChanges!: PriceChange[];
}

/**
 * Сущность Категории деталей
 */
@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ nullable: true })
  description?: string;

  @OneToMany(() => Part, (part) => part.category)
  parts!: Part[];
}

/**
 * Сущность Поставщика
 */
@Entity('suppliers')
export class Supplier {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  contact_email!: string;

  @Column()
  phone!: string;

  @Column()
  address!: string;

  @OneToMany(() => Part, (part) => part.supplier)
  parts!: Part[];
}

/**
 * Сущность Детали
 */
@Entity('parts')
export class Part {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  article_number!: string;

  @Column({ nullable: true })
  description?: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price!: number;

  @Column()
  quantity!: number;

  @ManyToOne(() => Supplier, (supplier) => supplier.parts, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'supplier_id' })
  supplier!: Supplier;

  @Column()
  supplier_id!: number;

  @ManyToOne(() => Category, (category) => category.parts, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'category_id' })
  category!: Category;

  @Column()
  category_id!: number;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  @OneToMany(() => PriceChange, (priceChange) => priceChange.part)
  priceChanges!: PriceChange[];
}

/**
 * Сущность Истории изменения цен
 */
@Entity('price_changes')
export class PriceChange {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Part, (part) => part.priceChanges, { onDelete: 'CASCADE' })
  part!: Part;

  @Column()
  part_id!: number;

  @ManyToOne(() => User, (user) => user.priceChanges, { onDelete: 'CASCADE' })
  user!: User;

  @Column()
  user_id!: number;

  @Column('decimal', { precision: 10, scale: 2 })
  old_price!: number;

  @Column('decimal', { precision: 10, scale: 2 })
  new_price!: number;

  @CreateDateColumn()
  changed_at!: Date;
}
