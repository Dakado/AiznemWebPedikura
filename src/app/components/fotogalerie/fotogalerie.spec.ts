import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fotogalerie } from './fotogalerie';

describe('Fotogalerie', () => {
  let component: Fotogalerie;
  let fixture: ComponentFixture<Fotogalerie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fotogalerie]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fotogalerie);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
