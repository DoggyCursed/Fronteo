import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';  // Inyectar HttpClient
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,  // Componente standalone
  imports: [RouterOutlet],  // Solo RouterOutlet es necesario aquí
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'my-app';

  constructor(private httpClient: HttpClient) {
    // Aquí puedes usar httpClient para hacer peticiones
  }
}
