import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-contato',
  imports: [MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './contato.html',
  styleUrl: './contato.css',
})
export class Contato {

}
