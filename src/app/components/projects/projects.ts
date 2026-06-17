import { Component } from '@angular/core';
import { Project } from '../../interfaces/project';
import { SingleProject } from './single-project/single-project';

@Component({
  selector: 'app-projects',
  imports: [SingleProject],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {

  projects: Project[]=[
    {
    name: 'Pokedex',
    used_stack: ['HTML', 'CSS', 'JavaScript'],
    img: 'Kein Bild vorhanden',
    },
    {
    name: 'Bestell-App',
    used_stack: ['HTML', 'CSS', 'JavaScript'],
    img: 'Kein Bild vorhanden',
    },
    {
    name: 'Sakura Ramen',
    used_stack: ['HTML', 'CSS', 'JavaScript'],
    img: 'Kein Bild vorhanden',
    },
  ];
}
