import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";

import { ForProductDirective } from "./directives/for-product.directive";

@NgModule({
  declarations: [ForProductDirective],
  imports: [CommonModule],
  exports: [ForProductDirective],
})
export class CoreModule {}
