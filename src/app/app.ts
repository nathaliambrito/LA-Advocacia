import { Component, signal } from '@angular/core';
import { RouterOutlet} from '@angular/router';
import { MatToolbar } from '@angular/material/toolbar';
import { Home } from './home/home';
import { Sobre } from './sobre/sobre';
import { Contato } from './contato/contato';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatToolbar, Home, Sobre, Contato, MatIcon],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('Advocacia');
}
