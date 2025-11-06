import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaylistPanel } from './playlist-panel';

describe('PlaylistPanel', () => {
  let component: PlaylistPanel;
  let fixture: ComponentFixture<PlaylistPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlaylistPanel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaylistPanel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
