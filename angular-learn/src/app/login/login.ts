import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  title = "counter App";
  count:number=0;

  increment(){
    this.count++;
  }
  decrement(){
    this.count--;
  }
  reset(){
    this.count=0;
  }



}
