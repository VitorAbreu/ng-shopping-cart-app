import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { CartComponent } from './cart.component';
import { CartService } from '../../services/cart.service';

describe('CartComponent', () => {
  let component: CartComponent;
  let fixture: ComponentFixture<CartComponent>;
  let cartSpy: jasmine.SpyObj<CartService>;

  beforeEach(async(() => {
    cartSpy = jasmine.createSpyObj('CartService', [
      'getCartUpdates',
      'getTotalUpdates',
      'getItems',
      'removeProduct',
    ]);
    cartSpy.getCartUpdates.and.returnValue(of([]));
    cartSpy.getTotalUpdates.and.returnValue(of(0));
    cartSpy.getItems.and.returnValue([]);

    TestBed.configureTestingModule({
      declarations: [CartComponent],
      providers: [{ provide: CartService, useValue: cartSpy }],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
    expect(cartSpy.getCartUpdates).toHaveBeenCalled();
    expect(cartSpy.getTotalUpdates).toHaveBeenCalled();
  });
});
