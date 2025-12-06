import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavComponent } from './component/nav/nav.component';
import { FooterComponent } from './component/footer/footer.component';
import { AcceuilComponent } from './component/acceuil/acceuil.component';
import { SpetialiteComponent } from './component/spetialite/spetialite.component';
import { PopularComponent } from './component/popular/popular.component';
import { GalleryComponent } from './component/gallery/gallery.component';
import { RevoirComponent } from './component/revoir/revoir.component';
import { OrdreComponent } from './component/ordre/ordre.component';

@NgModule({
  declarations: [
    AppComponent,
    NavComponent,
    FooterComponent,
    AcceuilComponent,
    SpetialiteComponent,
    PopularComponent,
    GalleryComponent,
    RevoirComponent,
    OrdreComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
