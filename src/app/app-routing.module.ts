import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FooterComponent } from './component/footer/footer.component';
import { NavComponent } from './component/nav/nav.component';
import { AcceuilComponent } from './component/acceuil/acceuil.component';
import { SpetialiteComponent} from './component/spetialite/spetialite.component';
import { PopularComponent } from './component/popular/popular.component';
import { GalleryComponent } from './component/gallery/gallery.component';
import { RevoirComponent } from './component/revoir/revoir.component';
import { OrdreComponent } from './component/ordre/ordre.component';


const routes: Routes = [
  {
    path :'', component : NavComponent
  },
  {
    path :'', component : FooterComponent
  },  
  {
    path :'', component : AcceuilComponent
  },
  {
    path :'', component : SpetialiteComponent
  },
  {
    path :'', component : PopularComponent
  },
  {
    path :'', component : GalleryComponent
  },
  {
    path :'', component : RevoirComponent
  },
  {
    path :'', component : OrdreComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

