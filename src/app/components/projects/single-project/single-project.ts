import { Component, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Project } from '../../../interfaces/project';

@Component({
  selector: 'single-project',
  imports: [],
  templateUrl: './single-project.html',
  styleUrl: './single-project.scss',
})
export class SingleProject {

  value = input.required<Project>();

  constructor(private sanitizer: DomSanitizer) {}

  svgHtml(): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(this.value().img);
  }
}
