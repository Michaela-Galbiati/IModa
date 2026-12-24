import { RouterTestingModule } from '@angular/router/testing';
import { LookbookComponent } from '../lookbook/lookbook.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutonoComponent } from './outono.component';

describe('OutonoComponent', () => {
  let component: OutonoComponent;
  let fixture: ComponentFixture<OutonoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LookbookComponent, RouterTestingModule],
      declarations: [ OutonoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutonoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelectorAll('.looks img').length).toBe(10);
  });
});
