import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchNurses } from './search-nurses';

describe('SearchNurses', () => {
  let component: SearchNurses;
  let fixture: ComponentFixture<SearchNurses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchNurses],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchNurses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
