import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent {

  @Input() products: Product[] = [];

  @Output() productDeleted = new EventEmitter<number>();

  delete(id: number) {
    this.productDeleted.emit(id);
  }
}