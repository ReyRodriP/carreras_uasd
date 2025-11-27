import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './pages/home/home';
import { Header } from './components/header/header';
import { Menu } from './components/menu/menu';
import { Plans } from './pages/study_plans/plans/plans';
import { Campus } from './pages/campus/campus/campus';
import { Login } from './pages/login/login';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Header, Menu, Plans, Campus, Login, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('uasd_pensum');
}
