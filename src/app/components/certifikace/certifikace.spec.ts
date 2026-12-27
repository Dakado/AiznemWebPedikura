import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Certifikace } from './certifikace';

describe('Certifikace', () => {
  let component: Certifikace;
  let fixture: ComponentFixture<Certifikace>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Certifikace]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Certifikace);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
