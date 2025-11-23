import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIf, NgFor , NgSwitch, NgSwitchCase, NgSwitchDefault} from '@angular/common';
import {AppendPipe} from './pipes/append.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet , NgIf,NgFor,NgSwitch, NgSwitchCase, NgSwitchDefault,AppendPipe  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})  
export class AppComponent {
  title = 'directiveLearning';

  //NgIf diective
  isLoggedIn : boolean = true;
  Dispaly = 'Dhanraj26';

  //NgIf for the double

  isCreate :boolean = true;
  isAppeicate:boolean = false;
  Dispaly1 = 'Dhanraj261';


  //using the NgTempletae For Else
  isNamed: boolean = true;
  Dispaly2:string = 'Dhanraj';

  //used the NgFor to itreate the perticular user
  name1: string[] = ['Dhanraj','mukesh','Gautam'];

  Nagigate(){
    console.log('clicked')
  }

  //ngSwitch satement in HTML based conditional rendering

  

  grade:string = '';

  //create the custom pipe
   value:string = 'Dhanraj'
}


