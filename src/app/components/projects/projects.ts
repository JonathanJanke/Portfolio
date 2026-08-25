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
    name: 'Join',
    used_stack: ['HTML', 'CSS', 'JavaScript'],
    img: 'assets/join.png',
    github: "Link",
    livetest: "Link"
    },
    {
    name: 'Pokédex',
    used_stack: ['HTML', 'CSS', 'JavaScript'],
    img: 'assets/pokedex.png',
    github: "Link",
    livetest: "Link"
    },
    {
    name: 'Sharkie',
    used_stack: ['HTML', 'CSS', 'JavaScript'],
    img: 'assets/sharkie.png',
    github: "Link",
    livetest: "Link"
    },
  ];
}
