import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CropCare } from './crop-care';

describe('CropCare', () => {
  let component: CropCare;
  let fixture: ComponentFixture<CropCare>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CropCare]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CropCare);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
