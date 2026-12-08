import { Component, inject } from '@angular/core';
import { CATEGORIES, Category } from '../../../core/models/category.model';
import { FormBuilder, FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BookService } from '../../../core/services/book-service';

@Component({
  selector: 'app-new-book',
  imports: [ReactiveFormsModule],
  templateUrl: './new-book.html',
  styleUrl: './new-book.css',
})
export class NewBook {
    categories = CATEGORIES;
    
    currentYear=2026;
    fb = inject(FormBuilder);

    bookService = inject(BookService);

    form:FormGroup =this.fb.group({
      title: ['' ],
      author: [''],
      isbn: [ '' ],
      year: [this.currentYear  ],
      category: this.fb.control<Category>('Informatique' ),
      available: [true],
      //tags: this.fb.array<FormControl<string>>([]),
    });

    /*get tags() {
        return this.form.controls.tags;
  }*/
    submit(){
      if(this.form.valid){
        console.log(this.form.value);
        this.bookService.saveBook(this.form.value).subscribe({
          next: data=>{
            console.log(data);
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
