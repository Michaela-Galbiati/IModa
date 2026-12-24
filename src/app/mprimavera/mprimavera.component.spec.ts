import { RouterTestingModule } from '@angular/router/testing';
import { LookbookComponent } from '../lookbook/lookbook.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MprimaveraComponent } from './mprimavera.component';

describe('MprimaveraComponent', () => {
  let component: MprimaveraComponent;
  let fixture: ComponentFixture<MprimaveraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LookbookComponent, RouterTestingModule],
      declarations: [ MprimaveraComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MprimaveraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelectorAll('.looks img').length).toBe(9);
  });
});
