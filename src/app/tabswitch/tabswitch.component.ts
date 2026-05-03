import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tabswitch',
  templateUrl: './tabswitch.component.html',
  styleUrls: ['./tabswitch.component.scss']
})
export class TabswitchComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  selectecskills : string = 'html'

  onClick(skill:string){
    this.selectecskills = skill;
  }

}
