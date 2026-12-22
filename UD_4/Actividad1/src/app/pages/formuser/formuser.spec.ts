import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Formuser } from './formuser';

describe('Formuser', () => {
  let component: Formuser;
  let fixture: ComponentFixture<Formuser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Formuser],
    }).compileComponents();

    fixture = TestBed.createComponent(Formuser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
