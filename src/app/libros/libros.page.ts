import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-libros',
  standalone: true,
  templateUrl: './libros.page.html',
  styleUrls: ['./libros.page.scss'],
  imports: [CommonModule, IonicModule, RouterModule], // ✅ agregado
})
export class LibrosPage {
  constructor(private location: Location) {}

  goBack() {
    this.location.back();
  }
}
