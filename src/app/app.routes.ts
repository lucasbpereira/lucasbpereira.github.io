import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Curriculum } from './pages/curriculum/curriculum';
import { Quote } from './pages/quote/quote';
import { Blog } from './pages/blog/blog';

export const routes: Routes = [
  {path: '', pathMatch: 'full', component: Home},
  {path: 'curriculum', component: Curriculum},
  {path: 'quote', component: Quote},
  {path: 'blog', component: Blog},
];
