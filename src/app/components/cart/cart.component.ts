import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import { CartService } from '../../services/cart.service';

@Component({
    selector: 'cart',
    templateUrl: 'cart.component.html',
    styleUrls: ['cart.component.css'],
    changeDetection: ChangeDetectionStrategy.Default
})
export class CartComponent {
    items$: Observable<any[]>;
    total$: Observable<number>;

    constructor(
        public cart: CartService,
    ) {
        this.items$ = cart.getCartUpdates();
        this.total$ = cart.getTotalUpdates();
    }

    clearAll(): void {
        const items = this.cart.getItems();
        items.forEach(item => this.cart.removeProduct(item.product, true));
    }
}
