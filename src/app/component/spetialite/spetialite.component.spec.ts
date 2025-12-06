import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpetialiteComponent } from './spetialite.component';

describe('SpetialiteComponent', () => {
  let component: SpetialiteComponent;
  let fixture: ComponentFixture<SpetialiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpetialiteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpetialiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
