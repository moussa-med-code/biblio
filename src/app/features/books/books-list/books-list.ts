import { Component, inject, OnInit } from '@angular/core';
import { filter, Observable } from 'rxjs';
import { Book } from '../../../core/models/book.model';
import { BookService } from '../../../core/services/book-service';
import { AsyncPipe, NgForOf } from '@angular/common';

@Component({
  selector: 'app-books-list',
  imports: [AsyncPipe, NgForOf],
  templateUrl: './books-list.html',
  styleUrl: './books-list.css',
})
export class BooksList implements OnInit {
 
  books$:Observable<Book[]> |null =null;
  loading:boolean =false;
  booksList:Book[]=[];

  bookService:BookService =inject(BookService);

  ngOnInit(){
    this.books$ = this.bookService.findAll();

    /*this.bookService.findAll().subscribe({
       next : data  => {
        
          this.booksList = [... data];

       },
       error: err=>{
          console.log('erreur '+ err);
       } 
    });*/
    
  }

}
