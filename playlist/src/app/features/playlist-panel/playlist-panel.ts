import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Playlistltem } from '../../../shared/models';

@Component({
  selector: 'app-playlist-panel',
  standalone: false,
  templateUrl: './playlist-panel.html',
  styleUrl: './playlist-panel.css',
})
export class PlaylistPanel {
    @Input() songs: Playlistltem[] = [];
    @Output() move = new EventEmitter<{id: number,direction: 'up' | 'down'}>();
    @Output() remove = new EventEmitter<number>();
    @Output() clear = new EventEmitter<void>();

    moveUp(id: number){
      this.move.emit({id, direction: 'up'});
    }

    moveDown(id: number){
      this.move.emit({id, direction: 'down'});
    }

    del(id: number){
      this.remove.emit(id);
    }

    clearAll(){
      this.clear.emit();
    }
}
