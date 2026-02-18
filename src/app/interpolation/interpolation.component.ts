import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms'

@Component({
  selector: 'app-interpolation',
  imports: [FormsModule],
  templateUrl: './interpolation.component.html',
  styleUrl: './interpolation.component.css'
})
export class InterpolationComponent {
  title= 'String Inter....';
  num1= 10;
  num2 = 15;
  greaterErr= false;

  add(num1:number, num2: number){
    return num1 + num2
  }

  user={
    name: 'suresh anandharj',
    gender: 'M',
    age: 23
  }

  // property binding
  propertyName = 'text-3xs bg-green-600'

  //event binding
  username= "suresh..."
  email= "suresh01@gmail.com"
  chnageText($evt: Event){
    this.username = ($evt.target as HTMLInputElement).value;
  }
}
