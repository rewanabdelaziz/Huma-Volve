import { Component, signal } from '@angular/core';
import { Parent } from "./components/parent/parent";

@Component({
  selector: 'app-root',
  imports: [Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Huma-Volve');
}
