import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Mainpage } from "./components/mainpage/mainpage";
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Mainpage,Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Portfolio');
}
