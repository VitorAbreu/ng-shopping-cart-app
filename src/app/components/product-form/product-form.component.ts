import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
  @Output() productSaved = new EventEmitter<void>();

  form: FormGroup;
  submitAttempted = false;
  saveError = false;
  saving = false;

  constructor(
    private fb: FormBuilder,
    private productsService: ProductsService,
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: [
        '',
        [Validators.required, Validators.maxLength(30)],
      ],
      description: ['', Validators.required],
      price: [
        '',
        [
          Validators.required,
          Validators.min(0.01),
          Validators.pattern(/^\d+(\.\d{1,2})?$/),
        ],
      ],
      imgUrl: ['', [Validators.required]],
    });
  }

  onSubmit(): void {
    this.submitAttempted = true;
    this.saveError = false;
    if (this.form.invalid) {
      return;
    }

    this.saving = true;
    const formValue = this.form.value;
    this.productsService
      .createProduct({
        name: String(formValue.name).trim(),
        description: String(formValue.description).trim(),
        price: Number(formValue.price),
        imgUrl: String(formValue.imgUrl).trim(),
        type: 'default',
      })
      .subscribe(
        () => {
          this.saving = false;
          this.form.reset();
          this.submitAttempted = false;
          this.productSaved.emit();
        },
        () => {
          this.saving = false;
          this.saveError = true;
        },
      );
  }

  onReset(): void {
    this.form.reset();
    this.submitAttempted = false;
    this.saveError = false;
  }

  showError(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && (control.touched || this.submitAttempted);
  }
}
