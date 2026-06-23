import {
  Component,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import {
  Router
} from '@angular/router';

import {
  ProductService
} from '../../services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-product.component.html'
})
export class AddProductComponent
  implements OnInit {

  productForm!: FormGroup;

  departments: any[] = [];

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.productForm =
      this.fb.group({

        product_name: [
          '',
          Validators.required
        ],

        department: [
          '',
          Validators.required
        ],

        availability: [
          '',
          Validators.required
        ],

        chances_of_return: [
          '',
          Validators.required
        ],

        acceptance_prediction: [
          ''
        ]
      });

    this.loadDepartments();

    this.productForm
      .valueChanges
      .subscribe(() => {

        this.calculatePrediction();
      });
  }

  loadDepartments() {

    this.productService
      .getDepartments()
      .subscribe((response: any) => {

        this.departments = response;
      });
  }

  calculatePrediction() {

    const availability =
      this.productForm.get(
        'availability'
      )?.value;

    const chance =
      this.productForm.get(
        'chances_of_return'
      )?.value;

    const prediction =
      availability === 'HIGH' ||
        chance === 'HIGH'
        ? 'Not Acceptable'
        : 'Acceptable';

    this.productForm.patchValue(
      {
        acceptance_prediction:
          prediction
      },
      {
        emitEvent: false
      }
    );
  }

  saveProduct() {

    if (this.productForm.invalid) {
      return;
    }

    this.productService
      .addProduct(
        this.productForm.getRawValue()
      )
      .subscribe({

        next: () => {

          alert(
            'Product added successfully'
          );

          this.router.navigate([
            '/products'
          ]);
        }
      });
  }
}