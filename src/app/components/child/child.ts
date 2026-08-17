import { Component, EventEmitter, input, Input, model, output, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  // model
  checkedValue = model<boolean>()

  toggle(){
    this.checkedValue.update(val => !val)
  }

  // ===================================================================
  // input and output signals

  // checkedValue = input.required<boolean>();
  // checkedChange = output<boolean>()

  // toggle(){
  //   const newValue = !this.checkedValue();
  //   this.checkedChange.emit(newValue); 
  // }

  // ===================================================================
  // old @input and @Output

  // @Input({ required: true }) checkedValue = false;
  // @Output() checkedChange = new EventEmitter<boolean>();

  // toggle() {
  //   this.checkedValue = !this.checkedValue;
  //   this.checkedChange.emit(this.checkedValue); 
  // }


}
