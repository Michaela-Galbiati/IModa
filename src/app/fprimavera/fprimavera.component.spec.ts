import { RouterTestingModule } from '@angular/router/testing';
import { LookbookComponent } from '../lookbook/lookbook.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FprimaveraComponent } from './fprimavera.component';

describe('FprimaveraComponent', () => {
  let component: FprimaveraComponent;
  let fixture: ComponentFixture<FprimaveraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LookbookComponent, RouterTestingModule],
      declarations: [ FprimaveraComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FprimaveraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelectorAll('.looks img').length).toBe(10);
  });
});
