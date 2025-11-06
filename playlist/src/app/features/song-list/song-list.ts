import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Song } from '../../../shared/models';

@Component({
  selector: 'app-song-list',
  standalone: false,
  templateUrl: './song-list.html',
  styleUrl: './song-list.css',
})
export class SongList {
  @Input() songs: Song[] = [];
  @Output() add = new EventEmitter<Song>();

  addSong(s: Song){
    this.add.emit(s);
  }

  trackById(index: number, item: Song) {
  return item.id;
}

}
