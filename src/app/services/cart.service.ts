import { CartDataService } from './cart-data.service';
import { Injectable } from '@angular/core';
import { CartItem } from '../core/interfaces/cart-item.interface';
import { BehaviorSubject } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { Product } from '../core/interfaces/product.interface';

interface CartProducts {
    items: CartItem[];
    total: number;
}

@Injectable()
export class CartService {
    protected _products: CartProducts = {
        items: [],
        total: 0,
    };

    protected _cartState = new BehaviorSubject<CartProducts>({
        items: [],
        total: 0,
    });

    constructor(
        protected dataService: CartDataService,
    ) { }

    getStoredCartItems() {
        this.dataService.fetchAll().pipe(take(1)).subscribe(
            (items) => {
                const list = items || [];
                const total = this.calculateTotal(list);
                this.updateCartState({ items: list, total });
            },
        );
    }

    addProduct(product: Product) {
        const items = [...this.getProducts().items];
        const idx = items.findIndex((i) => i.product.id === product.id);

        if (idx >= 0) {
            const item = items[idx];
            item.amount += 1;
            this.calculateSubtotal(item);
        } else {
            const newItem: CartItem = {
                id: product.id,
                product,
                amount: 1,
                subtotal: product.price,
            };
            items.push(newItem);
        }

        const total = this.calculateTotal(items);
        this.updateCartState({ items, total });
    }

    removeProduct(product: Product, shouldRemoveAll = false) {
        const items = [...this.getProducts().items];
        const idx = items.findIndex((i) => i.product.id === product.id);
        if (idx < 0) {
            return;
        }

        const item = items[idx];
        if (shouldRemoveAll || item.amount <= 1) {
            items.splice(idx, 1);
        } else {
            item.amount -= 1;
            this.calculateSubtotal(item);
        }

        const total = this.calculateTotal(items);
        this.updateCartState({ items, total });
    }

    //HELPER METHODS

    protected updateCartState(products: CartProducts) {
        this._products = products;
        this._cartState.next(products);
    }

    protected calculateTotal(items: CartItem[]): number {
        return items.reduce((total, item) => total += item.subtotal, 0);
    }

    protected calculateSubtotal(item: CartItem): CartItem {
        item.subtotal = item.product.price * item.amount;
        return item;
    }

    protected getProducts() {
        return this._products;
    }

    getItems() {
        return this.getProducts().items;
    }

    getItem(id: number) {
        return this.getProducts().items.find(
            (item) => item.product.id === id,
        );
    }

    getTotal() {
        return this.getProducts().total;
    }

    getCartUpdates() {
        return this._cartState.pipe(map(() => this.getItems()));
    }

    getItemUpdates(id: number) {
        return this._cartState.pipe(map(() => this.getItem(id)));
    }

    getTotalUpdates() {
        return this._cartState.pipe(map((s) => s.total));
    }
}
