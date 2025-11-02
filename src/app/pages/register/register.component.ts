
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import * as bootstrap from 'bootstrap';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  form: FormGroup;
  mensajeExito: string | null = null;
  mensajeError: string | null = null;

  constructor(private fb: FormBuilder) {
    // 🧱 Definición del formulario reactivo
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      aceptarTerminos: [false, [Validators.requiredTrue]]
    });
  }

  // ✅ Enviar formulario
  registrar() {
    this.mensajeExito = null;
    this.mensajeError = null;

    if (this.form.valid) {
      this.mensajeExito = '✅ Registro exitoso. ¡Bienvenido!';
      console.log('📦 Datos enviados:', this.form.value); // Aquí conectarás tu backend luego
      this.form.reset();
    } else {
      this.mensajeError = '⚠️ Por favor, corrige los errores del formulario.';
      this.form.markAllAsTouched();
    }
  }

  // ✅ Saber si un campo está inválido
  campoInvalido(campo: string): boolean {
    const control = this.form.get(campo);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  activarTooltip(event: Event) {
  const element = event.target as HTMLElement;
  if (element.getAttribute('data-bs-toggle') === 'tooltip') {
    const tooltip = bootstrap.Tooltip.getOrCreateInstance(element);
    tooltip.show();
  }
}

cerrarTooltip(event: Event) {
  const element = event.target as HTMLElement;
  const tooltip = bootstrap.Tooltip.getInstance(element);
  tooltip?.hide();
}
 

  
}