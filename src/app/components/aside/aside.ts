import { Component } from '@angular/core';
import { Newletter } from '../newletter/newletter';

@Component({
  selector: 'app-aside',
  imports: [Newletter],
  templateUrl: './aside.html',
  styleUrl: './aside.css',
})
export class Aside {}
