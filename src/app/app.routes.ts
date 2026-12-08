import { Routes } from '@angular/router';
import { BooksList } from './features/books/books-list/books-list';

export const routes: Routes = [
    {path:'' ,redirectTo:'books', pathMatch: 'full'},  
    {
        path:'books',
        loadChildren: () => import('./features/books/books.routes').then((m) => m.books_routes) ,
    }
];
