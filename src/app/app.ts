import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from "./components/hero/hero";
import { Header } from './components/header/header';
import { AboutMe } from "./components/about-me/about-me";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Hero, AboutMe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Portfolio');
}
