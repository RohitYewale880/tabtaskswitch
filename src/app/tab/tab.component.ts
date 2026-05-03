import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab',
  templateUrl: './tab.component.html',
  styleUrls: ['./tab.component.scss']
})
export class TabComponent implements OnInit {

  constructor() { }
  ngOnInit(): void {
  }
  selectecskills:string = 'html'

  onClick(skill:string){
    this.selectecskills = skill;
  }

}
