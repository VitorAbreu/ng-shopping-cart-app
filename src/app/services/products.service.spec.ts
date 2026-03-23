import { TestBed, inject } from '@angular/core/testing';
import { of } from 'rxjs';

import { ProductsService } from './products.service';
import { ProductsDataService } from './products-data.service';

describe('ProductsService', () => {
  let productsService: ProductsService;
  let dataservice: jasmine.SpyObj<ProductsDataService>;

  beforeEach(() => {
    dataservice = jasmine.createSpyObj('ProductsDataService', [
      'persist',
      'remove',
      'fetchAll',
      'fetchOne',
    ]);

    TestBed.configureTestingModule({
      providers: [
        { provide: ProductsDataService, useValue: dataservice },
        ProductsService,
      ]
    });
  });

  beforeEach(inject([ProductsService], (service: ProductsService) => {
    productsService = service;
  }));

  it('should be created', inject([ProductsService], (service: ProductsService) => {
    expect(service).toBeTruthy();
  }));

  it('can fetch all products', () => {
    productsService.fetchAll();
    expect(dataservice.fetchAll).toHaveBeenCalled();
  });

  it('createProduct should call persist with payload and default type', () => {
    const created = {
      id: 42,
      name: 'N',
      price: 9.99,
      description: 'd',
      imgUrl: 'https://x.test',
      type: 'default',
    };
    dataservice.persist.and.returnValue(of(created));

    productsService
      .createProduct({
        name: 'N',
        description: 'd',
        price: 9.99,
        imgUrl: 'https://x.test',
      })
      .subscribe((p) => expect(p).toEqual(created));

    expect(dataservice.persist).toHaveBeenCalledWith(
      jasmine.objectContaining({
        name: 'N',
        description: 'd',
        price: 9.99,
        imgUrl: 'https://x.test',
        type: 'default',
      }) as any,
    );
  });
});
