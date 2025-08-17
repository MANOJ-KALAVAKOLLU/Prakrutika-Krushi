import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paddy } from './paddy';

describe('Paddy', () => {
  let component: Paddy;
  let fixture: ComponentFixture<Paddy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paddy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Paddy);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
