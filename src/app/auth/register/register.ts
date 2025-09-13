import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent implements OnInit {
  isDarkMode: boolean = false;
  email = '';
  password = '';
  username: string = '';
  confirmpassword = '';
  errorMsg = '';
  successMsg = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const savedMode = localStorage.getItem('darkMode');
    this.isDarkMode = savedMode === 'true';
    this.applyTheme();
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('darkMode', this.isDarkMode.toString());
    this.applyTheme();
  }

  applyTheme(): void {
    const body = document.body;
    if (this.isDarkMode) {
      body.classList.add('theme-dark');
      body.classList.remove('theme-light');
    } else {
      body.classList.add('theme-light');
      body.classList.remove('theme-dark');
    }
  }

  register(): void {
    this.errorMsg = '';
    this.successMsg = '';

    if (!this.username && !this.email) {
      this.errorMsg = 'Debes ingresar un nombre de usuario o correo';
      return;
    }

    if (this.password !== this.confirmpassword) {
      this.errorMsg = 'Las contraseñas no coinciden';
      return;
    }

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    const body = {
      username: this.username,
      email: this.email,
      password: this.password
    };

    this.http.post('http://127.0.0.1:8000/register/', body, { headers }).subscribe({
      next: () => {
        this.successMsg = 'Cuenta creada correctamente. Redirigiendo...';
        setTimeout(() => window.location.href = '/login', 2000);
      },
      error: (err) => {
        console.error('Error en registro:', err);
        if (err.error) {
          const firstError = typeof err.error === 'object'
            ? Object.values(err.error)[0]
            : err.error;
          this.errorMsg = Array.isArray(firstError) ? firstError[0] : firstError;
        } else {
          this.errorMsg = 'Error al registrar el usuario';
        }
      }
    });
  }
}
