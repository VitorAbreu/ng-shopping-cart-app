import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  Input,
  OnDestroy,
} from "@angular/core";
import { Subscription } from "rxjs";

import { Product } from "../../core/interfaces/product.interface";
import { CartItem } from "../../core/interfaces/cart-item.interface";
import { CartService } from "../../services/cart.service";

@Component({
  selector: "cart-item-control",
  templateUrl: "cart-item-control.component.html",
  styleUrls: ["cart-item-control.component.css"],
  changeDetection: ChangeDetectionStrategy.Default,
})
export class CartItemControlComponent implements OnInit, OnDestroy {
  @Input() product: Product;

  item: CartItem;
  private cartItemSub: Subscription;

  constructor(public cart: CartService) {}

  ngOnInit() {
    this.item = this.cart.getItem(this.product.id);
    this.cartItemSub = this.cart
      .getItemUpdates(this.product.id)
      .subscribe((item) => {
        this.item = item;
      });
  }

  ngOnDestroy(): void {
    if (this.cartItemSub) {
      this.cartItemSub.unsubscribe();
    }
  }
}
