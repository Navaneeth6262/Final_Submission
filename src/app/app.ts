import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './ui/navbar/navbar';
import { Home } from './ui/home/home';
import { Footer } from './ui/footer/footer';
import { Product } from './ui/product/product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,Home,Footer,Product],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('apiproject');
}
