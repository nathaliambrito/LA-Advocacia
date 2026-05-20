import { Component } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';


@Component({
  selector: 'app-home',
  imports: [MatCardModule, MatToolbarModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {

}
