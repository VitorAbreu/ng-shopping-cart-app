import { Component, ChangeDetectionStrategy } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map, switchMap, shareReplay } from 'rxjs/operators';

import { ProductsService } from '../../services/products.service';
import { Product } from '../../core/interfaces/product.interface';

@Component({
    selector: 'home-page',
    templateUrl: 'home.component.html',
    styleUrls: ['home.component.css'],
    changeDetection: ChangeDetectionStrategy.Default
})
export class HomePageComponent {
    private readonly refreshProducts$ = new BehaviorSubject<void>(undefined);

    sortBy$ = new BehaviorSubject<'price' | 'name'>('price');
    sortedProducts$: Observable<Product[]>;
    showSortDropdown = false;

    constructor(
        public products: ProductsService,
    ) {
        const allProducts$ = this.refreshProducts$.pipe(
            switchMap(() => this.products.fetchAll()),
            shareReplay(1),
        );

        this.sortedProducts$ = combineLatest([
            allProducts$,
            this.sortBy$,
        ]).pipe(
            map(([list, criterion]) => this.sortProducts(list || [], criterion)),
        );
    }

    private sortProducts(products: Product[], criterion: 'price' | 'name'): Product[] {
        const copy = [...products];
        if (criterion === 'name') {
            copy.sort((a, b) => {
                const nameA = a.name.toLowerCase();
                const nameB = b.name.toLowerCase();
                if (nameA < nameB) {
                    return -1;
                }
                if (nameA > nameB) {
                    return 1;
                }
                return 0;
            });
        } else {
            copy.sort((a, b) => a.price - b.price);
        }
        return copy;
    }

    onSortChange(criteria: 'price' | 'name'): void {
        this.sortBy$.next(criteria);
        this.showSortDropdown = false;
    }

    onProductSaved(): void {
        this.refreshProducts$.next(undefined);
    }
}
