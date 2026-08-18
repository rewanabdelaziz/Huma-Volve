import { Component, signal } from '@angular/core';
import { Child } from "../child/child";

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
  // model 
  checkedValue = signal(true)
  toggle(){
    this.checkedValue.update(val => !val)
  }

  // ===============================
  // input and output signals

  // checkedValue = signal(true)


  // ===============================
  // old way

  // checkedValue = true
}
