import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-primer-componente',
  imports: [],
  templateUrl: './primer-componente.html',
  styleUrl: './primer-componente.css',
})
export class PrimerComponente {
  //objeto
  objeto = { carla: ['nombre'] };
  //aray
  personas = ['juanito', 'pedro'];
  //señal
  counterSignal = signal(10);

  // Propiedad de clase
  saludoBase = 'Hola';
  // Método de clase
  saludar(nombre: string) {
    let mensaje = `${this.saludoBase} ${nombre}`;
    return mensaje;
  }
  nombre(x: string) {
    return x;
  }
}
