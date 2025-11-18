import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import {  SignupComponent } from './signup/signup';

@Component({
  selector: 'app-root',
  imports: [SignupComponent,Login],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title =('angular-learn');
  name=("anand Kumar");
} 
