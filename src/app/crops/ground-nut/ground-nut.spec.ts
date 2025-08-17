import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroundNut } from './ground-nut';

describe('GroundNut', () => {
  let component: GroundNut;
  let fixture: ComponentFixture<GroundNut>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroundNut]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroundNut);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
