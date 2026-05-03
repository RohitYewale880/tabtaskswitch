import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabforswitchComponent } from './tabforswitch.component';

describe('TabforswitchComponent', () => {
  let component: TabforswitchComponent;
  let fixture: ComponentFixture<TabforswitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TabforswitchComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TabforswitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
