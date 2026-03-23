import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BehaviorSubject } from 'rxjs';

import { CartItemControlComponent } from './cart-item-control.component';
import { CartService } from '../../services/cart.service';
import { Product } from '../../core/interfaces/product.interface';

describe('CartItemControlComponent', () => {
  let component: CartItemControlComponent;
  let fixture: ComponentFixture<CartItemControlComponent>;
  let cartSpy: jasmine.SpyObj<CartService>;
  let itemUpdates$: BehaviorSubject<undefined>;
  const mockProduct: Product = {
    id: 123,
    name: 'Mock Product',
    price: 100,
  };

  beforeEach(async(() => {
    itemUpdates$ = new BehaviorSubject(undefined);
    cartSpy = jasmine.createSpyObj('CartService', ['getItem', 'getItemUpdates']);
    cartSpy.getItem.and.returnValue(undefined);
    cartSpy.getItemUpdates.and.returnValue(itemUpdates$.asObservable());

    TestBed.configureTestingModule({
      declarations: [CartItemControlComponent],
      providers: [{ provide: CartService, useValue: cartSpy }],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CartItemControlComponent);
    fixture.componentInstance.product = mockProduct;
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
    expect(cartSpy.getItem).toHaveBeenCalledWith(mockProduct.id);
    expect(cartSpy.getItemUpdates).toHaveBeenCalledWith(mockProduct.id);
  });

  it('should unsubscribe when component is destroyed', () => {
    const sub = (component as any).cartItemSub;
    spyOn(sub, 'unsubscribe').and.callThrough();
    fixture.destroy();
    expect(sub.unsubscribe).toHaveBeenCalled();
  });
});
