import { Component, inject, OnInit } from '@angular/core';
import { filter, Observable } from 'rxjs';
import { Book } from '../../../core/models/book.model';
import { BookService } from '../../../core/services/book-service';
import { AsyncPipe } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-books-list',
  imports: [AsyncPipe, RouterModule],
  templateUrl: './books-list.html',
  styleUrl: './books-list.css',
})
export class BooksList implements OnInit {
 
  books$:Observable<Book[]> |null =null;
  loading:boolean =false;
  booksList:Book[]=[];

  bookService:BookService =inject(BookService);

  ngOnInit(){
    this.loadBooks();

    /*this.bookService.findAll().subscribe({
       next : data  => {
        
          this.booksList = [... data];

       },
       error: err=>{
          console.log('erreur '+ err);
       } 
    });*/
    
  }

  loadBooks(){
    this.books$ = this.bookService.findAll();
  }

  deleteBook(id:number){
    this.bookService.deleteBook(id).subscribe({
      next: ()=>{
        this.loadBooks();
      },
      error: err=>{
        console.log('erreur '+ err);
      }
    });
  }

}
