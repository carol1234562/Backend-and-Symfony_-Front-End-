import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeHospital } from './home-hospital';

describe('HomeHospital', () => {
  let component: HomeHospital;
  let fixture: ComponentFixture<HomeHospital>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeHospital],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeHospital);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
