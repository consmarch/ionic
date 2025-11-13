import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-libro',
  standalone: true,
  templateUrl: './libro.page.html',
  styleUrls: ['./libro.page.scss'],
  imports: [CommonModule, IonicModule, RouterModule],
})
export class LibroPage {
  constructor(private location: Location) {}

  goBack() {
    this.location.back();
  }
}
