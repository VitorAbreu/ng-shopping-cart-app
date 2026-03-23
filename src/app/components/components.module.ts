import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";

import { CartItemControlComponent } from "./cart-item-control/cart-item-control.component";
import { CartComponent } from "./cart/cart.component";
import { ProductsListComponent } from "./product-list/products-list.component";
import { ProductFormComponent } from "./product-form/product-form.component";

const components = [
  ProductsListComponent,
  CartComponent,
  CartItemControlComponent,
  ProductFormComponent,
];

@NgModule({
  declarations: [...components],
  imports: [CommonModule, ReactiveFormsModule],
  exports: [...components],
})
export class ComponentsModule {}
