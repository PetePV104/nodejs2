import { Component } from '@angular/core';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { StudentsComponent } from './students/students';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Footer, StudentsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
