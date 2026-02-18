import { Component } from '@angular/core';
import { MenuComponent } from "./menu/menu.component";
import { InterpolationComponent } from "../interpolation/interpolation.component";

@Component({
  selector: 'app-container',
  imports: [MenuComponent, InterpolationComponent],
  templateUrl: './container.component.html',
  styleUrl: './container.component.css'
})
export class ContainerComponent {

}
