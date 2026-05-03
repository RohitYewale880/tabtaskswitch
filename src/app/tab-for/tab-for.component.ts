import { Component, OnInit } from '@angular/core';
import { Itab } from '../shaired/model/tab';

@Component({
  selector: 'app-tab-for',
  templateUrl: './tab-for.component.html',
  styleUrls: ['./tab-for.component.scss']
})
export class TabForComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  TabArr : Array<Itab> = [
      {
        tabTitle: 'Angular 14',
        frameWorkName: "angular 14",
        TabContent: " <strong> Angular </strong>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error quam blanditiis  suscipit in quod consequuntur pariatur illum neque odit dolore!"
      },
       {
        tabTitle: 'Node',
        frameWorkName: "node",
        TabContent: " <strong> Node </strong>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error quam blanditiis  suscipit in quod consequuntur pariatur illum neque odit dolore!"
      },
       {
        tabTitle: 'MongoDB',
        frameWorkName: "mongodb",
        TabContent: " <strong> MongoDB </strong>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error quam blanditiis  suscipit in quod consequuntur pariatur illum neque odit dolore!"
      },
       {
        tabTitle: 'Express',
        frameWorkName: "express",
        TabContent: " <strong> Express </strong>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error quam blanditiis  suscipit in quod consequuntur pariatur illum neque odit dolore!"
      }

  
    ]
    selectecskills :string = this.TabArr[1].frameWorkName


    trackbyfun(index : number, item : Itab){
      return item.frameWorkName
    }

    onClick(skill:string){
      this.selectecskills = skill;
    }

}
