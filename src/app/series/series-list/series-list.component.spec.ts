import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { faker } from '@faker-js/faker';
import { HttpClientModule } from '@angular/common/http';
import { SeriesListComponent } from './series-list.component';
import { SeriesService } from '../series.service';
import { Serie } from '../serie';

describe('SeriesListComponent', () => {
  let component: SeriesListComponent;
  let fixture: ComponentFixture<SeriesListComponent>;
  let debug: DebugElement;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      declarations: [SeriesListComponent],
      providers: [SeriesService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SeriesListComponent);
    component = fixture.componentInstance;
    component.series = [
      new Serie(
        faker.number.int({ min: 1, max: 1000 }), 
        faker.lorem.words(3),                
        faker.company.name(),           
        faker.number.int({ min: 1, max: 15 }), 
        faker.lorem.sentence(),             
        faker.internet.url(),            
        faker.image.url()                  
      )
    ];

    fixture.detectChanges();
    debug = fixture.debugElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Component has a table', () => {
    expect(debug.query(By.css('tbody')).childNodes.length).toBeGreaterThan(0);
  });

  it('should have a dd element with the series name', () => {
    const dd = debug.query(By.css('dd'));
    const content: HTMLElement = dd.nativeElement;
    expect(content.textContent?.trim()).toEqual(component.series[0].name);
  });
});
