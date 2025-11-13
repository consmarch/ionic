import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LibroPage } from './libro.page';

const routes: Routes = [
  {
    path: '',
    component: LibroPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes), LibroPage], // ✅ Importás el componente standalone
})
export class LibroPageModule {}
