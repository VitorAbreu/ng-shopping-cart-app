import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductsDataService } from './products-data.service';
import { NewProduct, Product } from '../core/interfaces/product.interface';

@Injectable()
export class ProductsService {
  constructor(
    protected dataService: ProductsDataService,
  ) {
  }

  fetchAll() {
    return this.dataService.fetchAll();
  }

  createProduct(payload: NewProduct): Observable<Product> {
    const body = {
      ...payload,
      type: payload.type ?? 'default',
    } as Product;
    return this.dataService.persist(body);
  }
}
