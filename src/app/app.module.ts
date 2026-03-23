import { BrowserModule } from '@angular/platform-browser';
import { NgModule, LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localePtBr from '@angular/common/locales/pt';

import { HttpClientModule } from '@angular/common/http';

registerLocaleData(localePtBr, 'pt-BR');
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { InMemoryBackendService } from './in-memory-backend-service'

import { AppComponent } from './app.component';
import { HomePageComponent } from './views/home/home.component';
import { ProductsDataService } from './services/products-data.service';
import { ProductsService } from './services/products.service';
import { CartDataService } from './services/cart-data.service';
import { CartService } from './services/cart.service';
import { CoreModule } from './core/core.module';
import { ComponentsModule } from './components/components.module';

@NgModule({
  declarations: [
    AppComponent,
    HomePageComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    HttpClientInMemoryWebApiModule.forRoot(InMemoryBackendService),
    ComponentsModule,
    CoreModule
  ],
  providers: [
    ProductsDataService,
    ProductsService,
    CartDataService,
    CartService,
    { provide: LOCALE_ID, useValue: 'pt-BR' },
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
