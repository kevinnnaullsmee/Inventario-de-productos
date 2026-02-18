import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Product } from '../product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductFormComponent {

  name: string = '';
  price: number = 0;

  @Output() productCreated = new EventEmitter<Product>();

  addProduct() {

    if (!this.name || this.price <= 0) return;

    const newProduct: Product = {
      id: Date.now(),
      name: this.name,
      price: this.price
    };

    this.productCreated.emit(newProduct);

    this.name = '';
    this.price = 0;
  }
}