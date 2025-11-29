import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './pages/home/home';
import { Header } from './components/header/header';
import { Menu } from './components/menu/menu';
import { Plans } from './pages/study_plans/plans/plans';
import { Campus } from './pages/campus/campus/campus';
import { Login } from './pages/login/login';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    FormsModule,
    Home,
    Header,
    Menu,
    Plans,
    Campus,
    Login
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('uasd_pensum');
}
