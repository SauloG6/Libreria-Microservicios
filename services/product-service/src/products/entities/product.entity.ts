import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { Category } from './category.entity';
import { ProductImage } from './product-image.entity';

export enum ProductStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  OUT_OF_STOCK = 'OUT_OF_STOCK',
  DISCONTINUED = 'DISCONTINUED',
}

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  title: string;

  @Column({ length: 255, nullable: true })
  author: string;

  @Column('text', { nullable: true })
  description: string;

  @Column({ length: 50, unique: true })
  isbn: string;

  @Column({ length: 255, nullable: true })
  publisher: string;

  @Column({ type: 'int', nullable: true })
  pages: number;

  @Column({ type: 'date', nullable: true })
  publishedDate: Date;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  discountPrice: number;

  @Column({ type: 'int', default: 0 })
  stock: number;

  @Column({ type: 'int', default: 0 })
  minStock: number;

  @Column({
    type: 'varchar',
    length: 20,
    enum: ProductStatus,
    default: ProductStatus.ACTIVE,
  })
  status: ProductStatus;

  @Column('decimal', { precision: 3, scale: 2, default: 0 })
  rating: number;

  @Column({ type: 'int', default: 0 })
  reviewCount: number;

  @Column({ type: 'int', default: 0 })
  viewCount: number;

  @Column({ type: 'int', default: 0 })
  salesCount: number;

  @Column('text', { nullable: true })
  tags: string; // JSON array as string

  @Column('text', { nullable: true })
  metadata: string; // JSON object as string

  @ManyToOne(() => Category, category => category.products, { nullable: true })
  category: Category;

  @Column({ nullable: true })
  categoryId: string;

  @OneToMany(() => ProductImage, image => image.product)
  images: ProductImage[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Virtual properties
  get isOnSale(): boolean {
    return this.discountPrice > 0 && this.discountPrice < this.price;
  }

  get finalPrice(): number {
    return this.isOnSale ? this.discountPrice : this.price;
  }

  get isInStock(): boolean {
    return this.stock > 0 && this.status === ProductStatus.ACTIVE;
  }

  get isLowStock(): boolean {
    return this.stock <= this.minStock && this.stock > 0;
  }
}
