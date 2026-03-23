import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  contador = signal(0);

  aumentar(): void {
    this.contador.update(v => v + 1);
  }

  diminuir(): void {
    this.contador.update(v => v - 1);
  }

  resetar(): void {
    this.contador.set(0);
  }
}
