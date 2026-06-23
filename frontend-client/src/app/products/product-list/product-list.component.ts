import {
  Component,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  Router
} from '@angular/router';

import {
  ProductService
} from '../../services/product.service';
import {
  ChangeDetectorRef
} from '@angular/core';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent
  implements OnInit {

  products: any[] = [];

  role = '';

  loading = false;

  constructor(
    private productService: ProductService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    console.log('Constructor called');
  }

  ngOnInit(): void {

    console.log('ngOnInit called');

    this.role = localStorage.getItem('role') || '';

    console.log('Role:', this.role);

    this.loadProducts();
  }

  loadProducts() {

    console.log('loadProducts called');

    this.productService
      .getProducts()
      .subscribe({

        next: (response: any) => {

          console.log('API Success');
          console.log(response);

          this.products = [...response];
          this.cdr.detectChanges();
        },

        error: (err) => {

          console.log('API Error');
          console.log(err);
        }
      });
  }

  navigateToAddProduct() {

    this.router.navigate([
      '/products/add'
    ]);
  }

  logout() {

    localStorage.clear();

    this.router.navigate([
      '/login'
    ]);
  }
}