import { Routes } from '@angular/router';
import { BooksList } from './books-list/books-list';
import { NewBook } from './new-book/new-book';

export const books_routes: Routes = [
    {path:'',component: BooksList },
    {path:'ajout',component: NewBook  }
];
