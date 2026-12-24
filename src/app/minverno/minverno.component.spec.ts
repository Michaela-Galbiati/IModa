import { RouterTestingModule } from '@angular/router/testing';
import { LookbookComponent } from '../lookbook/lookbook.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinvernoComponent } from './minverno.component';

describe('MinvernoComponent', () => {
  let component: MinvernoComponent;
  let fixture: ComponentFixture<MinvernoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LookbookComponent, RouterTestingModule],
      declarations: [ MinvernoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MinvernoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelectorAll('.looks img').length).toBe(10);
  });
});
