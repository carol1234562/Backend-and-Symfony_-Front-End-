import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NursesList } from './nurses-list';

describe('NursesList', () => {
  let component: NursesList;
  let fixture: ComponentFixture<NursesList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NursesList],
    }).compileComponents();

    fixture = TestBed.createComponent(NursesList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
