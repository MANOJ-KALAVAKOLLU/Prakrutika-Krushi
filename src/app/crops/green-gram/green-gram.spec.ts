import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GreenGram } from './green-gram';

describe('GreenGram', () => {
  let component: GreenGram;
  let fixture: ComponentFixture<GreenGram>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GreenGram]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GreenGram);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
