import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PrimerComponente } from './primer-componente/primer-componente';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PrimerComponente],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
