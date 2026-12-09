import { Component, inject, OnInit } from '@angular/core';
import { CATEGORIES, Category } from '../../../core/models/category.model';
import { FormBuilder, FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BookService } from '../../../core/services/book-service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Book } from '../../../core/models/book.model';

@Component({
  selector: 'app-new-book',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './new-book.html',
  styleUrl: './new-book.css',
})
export class NewBook implements OnInit {
    categories = CATEGORIES;
    
    currentYear=2026;
    fb = inject(FormBuilder);

    bookService = inject(BookService);
    route = inject(ActivatedRoute);
    router = inject(Router);

    id:any = null;
    isEdit:boolean = false;
    currentBook:Book | null = null;

    form:FormGroup =this.fb.group({
      title: ['' ],
      author: [''],
      isbn: [ '' ],
      year: [this.currentYear  ],
      category: this.fb.control<Category>('Informatique' ),
      available: [true],
      //tags: this.fb.array<FormControl<string>>([]),
    });

    ngOnInit(){
      this.route.paramMap.subscribe(params => {
        const idParam = params.get('id');
        if(idParam){
          const n = Number(idParam);
          this.id = isNaN(n) ? idParam : n;
          this.isEdit = true;
          this.bookService.findById(this.id).subscribe({
            next: (book:Book)=>{
              this.currentBook = book;
              this.form.patchValue(book);
            },
            error: err =>{
              console.log(`Erreur ${err}`);
            }
          });
        }else{
          this.id = null;
          this.isEdit = false;
          this.currentBook = null;
          this.form.reset({
            title: '',
            author: '',
            isbn: '',
            year: this.currentYear,
            category: 'Informatique',
            available: true
          });
        }
      });
    }

    /*get tags() {
        return this.form.controls.tags;
  }*/
    submit(){
      console.log(this.form.value);
      if(this.isEdit && this.id != null){
        const book = { ...(this.currentBook || {}), ...this.form.value, id: this.id };
        this.bookService.updateBook(this.id, book).subscribe({
          next: data=>{
            console.log(data);
            this.router.navigate(['/books']);
          },
          error: err =>{
            console.log(`Erreur ${err}`);
          }
        });
      }else{
        this.bookService.saveBook(this.form.value).subscribe({
          next: data=>{
            console.log(data);
            this.router.navigate(['/books']);
          },
          error: err =>{
            console.log(`Erreur ${err}`);
          }
        });
      }
    }

  
/*
  addTag(value = ''): void {
    this.tags.push(this.fb.control(value));
  }

  removeTag(index: number): void {
    this.tags.removeAt(index);
    this.form.markAsDirty();
  }*/
}
