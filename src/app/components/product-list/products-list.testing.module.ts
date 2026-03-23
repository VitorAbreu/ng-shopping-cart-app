import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";

import { ForProductDirective } from "../../core/directives/for-product.directive";
import { ProductsListComponent } from "./products-list.component";
import { ProductsListTestHostComponent } from "./products-list.test-host.component";

/** Só para testes: declara host + lista + diretiva no mesmo módulo. */
@NgModule({
  declarations: [
    ProductsListComponent,
    ForProductDirective,
    ProductsListTestHostComponent,
  ],
  imports: [CommonModule],
  exports: [ProductsListTestHostComponent],
})
export class ProductsListTestingModule {}
