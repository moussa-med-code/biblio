import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  apiUrl:string= 'http://localhost:3000/books';

  http = inject(HttpClient);

  //constructor(public https:HttpClient){}
  findAll():Observable<Book[]>{
    return this.http.get<Book[]>(this.apiUrl);
  }

  findById(id:any):Observable<Book>{
    return this.http.get<Book>(`${this.apiUrl}/${id}`);
  }

  saveBook(book:Book){
    return this.http.post<Book>(this.apiUrl,book);
  }

  updateBook(id:any, book:Book){
    return this.http.put<Book>(`${this.apiUrl}/${id}`, book);
  }

  deleteBook(id:any){
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
