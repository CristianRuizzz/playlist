import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { SongList } from './features/song-list/song-list';
import { PlaylistPanel } from './features/playlist-panel/playlist-panel';

@NgModule({
  declarations: [
    App,
    SongList,
    PlaylistPanel,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
