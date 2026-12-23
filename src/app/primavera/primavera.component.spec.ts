import { LookbookComponent } from '../lookbook/lookbook.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimaveraComponent } from './primavera.component';

describe('PrimaveraComponent', () => {
  let component: PrimaveraComponent;
  let fixture: ComponentFixture<PrimaveraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LookbookComponent],
      declarations: [ PrimaveraComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrimaveraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelectorAll('.looks img').length).toBe(10);
  });
});
