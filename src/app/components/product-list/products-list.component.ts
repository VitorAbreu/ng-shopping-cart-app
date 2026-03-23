import {
    AfterContentInit,
    ChangeDetectionStrategy,
    Component,
    ContentChildren,
    Input,
    OnInit,
    QueryList,
    TemplateRef,
} from '@angular/core';

import { ForProductDirective } from '../../core/directives/for-product.directive';
import { Product } from '../../core/interfaces/product.interface';

@Component({
    selector: 'products-list',
    templateUrl: 'products-list.component.html',
    styleUrls: ['products-list.component.css'],
    changeDetection: ChangeDetectionStrategy.Default
})
export class ProductsListComponent implements OnInit, AfterContentInit {
    @ContentChildren(ForProductDirective, { read: ForProductDirective }) productContainers = new QueryList<ForProductDirective>();

    @Input() products: Product[];

    templates: { [type: string]: TemplateRef<any> } = {};

    constructor() { }

    ngOnInit() {
    }

    ngAfterContentInit(): void {
        this.productContainers.forEach(container => {
            this.templates[container.forProductOfType] = container.template;
        });
    }

    /**
     * Template específico por `product.type` quando existir; senão sempre `default`.
     */
    getTemplate(product: Product): TemplateRef<any> {
        const byType =
            product?.type != null && product.type !== ''
                ? this.templates[product.type]
                : undefined;
        return byType ?? this.templates['default'];
    }

    getContext(product: Product) {
        return {
            $implicit: product,
        };
    }
}
