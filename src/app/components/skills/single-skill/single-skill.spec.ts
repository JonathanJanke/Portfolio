import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingleSkill } from './single-skill';

describe('SingleSkill', () => {
  let component: SingleSkill;
  let fixture: ComponentFixture<SingleSkill>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingleSkill],
    }).compileComponents();

    fixture = TestBed.createComponent(SingleSkill);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
