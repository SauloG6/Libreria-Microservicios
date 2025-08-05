import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { Invoice } from './invoice.entity';

@Entity('invoice_items')
export class InvoiceItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Invoice, invoice => invoice.items)
  invoice: Invoice;

  @Column()
  invoiceId: string;

  @Column()
  productId: string; // Reference to product from product service

  @Column({ length: 255 })
  productName: string;

  @Column({ length: 255, nullable: true })
  productDescription: string;

  @Column({ length: 50, nullable: true })
  productSku: string;

  @Column({ type: 'int' })
  quantity: number;

  @Column('decimal', { precision: 10, scale: 2 })
  unitPrice: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  discountAmount: number;

  @Column('decimal', { precision: 5, scale: 2, default: 0 })
  taxRate: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  taxAmount: number;

  @Column('decimal', { precision: 10, scale: 2 })
  total: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Virtual properties
  get subtotal(): number {
    return this.quantity * this.unitPrice;
  }

  get totalWithTax(): number {
    return this.total + this.taxAmount;
  }
}
