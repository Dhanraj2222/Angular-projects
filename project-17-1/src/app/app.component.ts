import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormsModule} from '@angular/forms';
import {NgClass,NgStyle} from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,FormsModule ,NgClass,NgStyle],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Hi Dhanraj';
  counter: number = 0;
  

  //attribute binding
  mybtn:string = 'Dbutton';
  isDisabled:boolean = false;
  isImage: string = '../assets/canteenImg.png';

  //styles binding

  bgColor : string = 'orange';
  textColor: string = 'green';
  decription: string = 'font-size:50px; color:red';

  //class binding

  redText:string = 'karmaRet';

  increment(){
    this.counter++
  }

  resetCount(){
    this.counter = 0;
  }

  //two way dataBinding
  inputText:string = "Welcome To Reverese"

  //example of the ngClass
  message:string = "Want to made become a milloniare";
  classes: string = "danger Text size"

  //example of ngStyle
  redColor:string = 'red';
}
