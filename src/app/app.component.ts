import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Shopping App';
  cartOpen = false;
  cartCount$: Observable<number>;
  cartTotal$: Observable<number>;

  constructor(private cartService: CartService) {
    this.cartCount$ = this.cartService.getCartUpdates().pipe(
      map(items => items.reduce((count, item) => count + item.amount, 0))
    );
    this.cartTotal$ = this.cartService.getTotalUpdates();
  }

  ngOnInit(): void {
    this.cartService.getStoredCartItems();
  }

  toggleCart(): void {
    this.cartOpen = !this.cartOpen;
  }
}
