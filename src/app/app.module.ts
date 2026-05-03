import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TabComponent } from './tab/tab.component';
import { TabForComponent } from './tab-for/tab-for.component';
import { TabswitchComponent } from './tabswitch/tabswitch.component';
import { TabforswitchComponent } from './tabforswitch/tabforswitch.component';


@NgModule({
  declarations: [
    AppComponent,
    TabComponent,
    TabForComponent,
    TabswitchComponent,
    TabforswitchComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
