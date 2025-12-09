import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmokeChartComponent } from './smoke-chart.component';

describe('SmokeChartComponent', () => {
  let component: SmokeChartComponent;
  let fixture: ComponentFixture<SmokeChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmokeChartComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmokeChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
