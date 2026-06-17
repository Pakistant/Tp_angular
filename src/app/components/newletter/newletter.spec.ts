import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Newletter } from './newletter';

describe('Newletter', () => {
  let component: Newletter;
  let fixture: ComponentFixture<Newletter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Newletter],
    }).compileComponents();

    fixture = TestBed.createComponent(Newletter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
