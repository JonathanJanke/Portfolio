import { Component, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Skill } from '../../../interfaces/skills';

@Component({
  selector: 'single-skill',
  imports: [],
  templateUrl: './single-skill.html',
  styleUrl: './single-skill.scss',
})
export class SingleSkill {
  value = input.required<Skill>();

  constructor(private sanitizer: DomSanitizer) {}

  svgHtml(): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(this.value().img);
  }
}