import { Routes } from '@angular/router';
import { Navbar } from './ui/navbar/navbar';
import { Home } from './ui/home/home';
import { Product } from './ui/product/product';
import { Footer } from './ui/footer/footer';
import { Singleview } from './ui/singleview/singleview';

export const routes: Routes = [
    {path:'navbar',component:Navbar},
    {path:'',component:Home},
    {path:'product',component:Product},
    {path:'footer',component:Footer},
    {path:'singleview-list/:titleid',component:Singleview}


];
