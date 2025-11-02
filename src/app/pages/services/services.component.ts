import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule], // ✅ necesario para *ngFor y {{ }}
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class ServicesComponent {
  services = ['Consultoría', 'Desarrollo Web', 'Soporte Técnico', 'Capacitación']; // ✅ lista de ejemplo

}
