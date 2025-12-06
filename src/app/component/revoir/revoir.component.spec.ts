import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevoirComponent } from './revoir.component';

describe('RevoirComponent', () => {
  let component: RevoirComponent;
  let fixture: ComponentFixture<RevoirComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RevoirComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevoirComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
