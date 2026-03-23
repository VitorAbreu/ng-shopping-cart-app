import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';

import { ProductFormComponent } from './product-form.component';
import { ProductsService } from '../../services/products.service';

describe('ProductFormComponent', () => {
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;
  let productsService: jasmine.SpyObj<ProductsService>;

  beforeEach(async(() => {
    productsService = jasmine.createSpyObj('ProductsService', ['createProduct']);
    productsService.createProduct.and.returnValue(
      of({
        id: 99,
        name: 'Test',
        price: 10,
        description: 'd',
        imgUrl: 'https://x.test',
        type: 'default',
      }),
    );

    TestBed.configureTestingModule({
      declarations: [ProductFormComponent],
      imports: [CommonModule, ReactiveFormsModule],
      providers: [{ provide: ProductsService, useValue: productsService }],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not call createProduct when form is invalid', () => {
    component.onSubmit();
    expect(productsService.createProduct).not.toHaveBeenCalled();
  });

  it('should call createProduct and emit productSaved when valid', (done) => {
    component.productSaved.subscribe(() => {
      expect(productsService.createProduct).toHaveBeenCalled();
      done();
    });

    component.form.patchValue({
      name: 'Nome',
      description: 'Desc',
      price: '10.5',
      imgUrl: 'https://example.com/img.png',
    });
    component.onSubmit();
    expect(productsService.createProduct).toHaveBeenCalledWith(
      jasmine.objectContaining({
        name: 'Nome',
        description: 'Desc',
        price: 10.5,
        imgUrl: 'https://example.com/img.png',
        type: 'default',
      }),
    );
  });

  it('should set saveError when createProduct fails', () => {
    productsService.createProduct.and.returnValue(throwError('err'));
    component.form.patchValue({
      name: 'Nome',
      description: 'Desc',
      price: '10',
      imgUrl: 'https://example.com/i.png',
    });
    component.onSubmit();
    expect(component.saveError).toBe(true);
  });
});
