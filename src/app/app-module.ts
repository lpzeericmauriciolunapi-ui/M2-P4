import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FondosComponent } from './fondos/fondos';
import { CajatextoComponent } from './cajatexto/cajatexto';

@NgModule({
  declarations: [
    App 
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    FondosComponent, 
    CajatextoComponent
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }