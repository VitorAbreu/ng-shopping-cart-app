import { async, ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";

import { ProductsListComponent } from "./products-list.component";
import { ProductsListTestHostComponent } from "./products-list.test-host.component";
import { ProductsListTestingModule } from "./products-list.testing.module";

describe("ProductsListComponent", () => {
  let component: ProductsListComponent;
  let fixture: ComponentFixture<ProductsListTestHostComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ProductsListTestingModule],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductsListTestHostComponent);
    component = fixture.debugElement.query(
      By.directive(ProductsListComponent)
    ).componentInstance;
    fixture.detectChanges();
  });

  it("should be created", () => {
    expect(component).toBeTruthy();
  });

  it("should render products", () => {
    component.products = [
      { id: 123, name: "Test 123", price: 150 },
      { id: 124, name: "Test 124", price: 1500 },
    ];
    fixture.detectChanges();
    expect(
      fixture.debugElement.queryAll(By.css(".product-grid-item")).length
    ).toEqual(component.products.length);
  });

  it("should render custom product types with custom template", () => {
    component.products = [
      { id: 124, name: "Test 124", price: 200, type: "test" },
    ];
    fixture.detectChanges();
    expect(
      fixture.debugElement.query(By.css(".test-product")).nativeElement
        .textContent
    ).toContain("TEST TEMPLATE");
  });

  it("should render default template provided type has no template", () => {
    component.products = [
      { id: 124, name: "Test 124", price: 150, type: "outlet" },
    ];
    fixture.detectChanges();
    expect(
      fixture.debugElement.query(By.css(".test-product")).nativeElement
        .textContent
    ).toContain("DEFAULT OVERRIDE");
  });

  it("should fall back to default when type is registered in product but not in templates", () => {
    component.products = [
      { id: 200, name: "Promo item", price: 50, type: "promo" },
    ];
    fixture.detectChanges();
    expect(
      fixture.debugElement.query(By.css(".test-product")).nativeElement
        .textContent
    ).toContain("DEFAULT OVERRIDE");
  });

  it("should render overriden default template if provided", () => {
    component.products = [{ id: 124, name: "Test 124", price: 150 }];
    fixture.detectChanges();
    expect(
      fixture.debugElement.query(By.css(".test-product")).nativeElement
        .textContent
    ).toContain("DEFAULT OVERRIDE");
  });
});
