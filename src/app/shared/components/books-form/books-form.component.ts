import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { BooksService } from '../../services/books.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { IBook } from '../../model/books';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-books-form',
  templateUrl: './books-form.component.html',
  styleUrls: ['./books-form.component.scss']
})
export class BooksFormComponent implements OnInit {
  bookForm !: FormGroup
  isInEditMode : boolean = false

  constructor(
    private _bookService : BooksService,
    private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.getForm()
    this.onEditBook()
  }

  getForm(){
    this.bookForm = new FormGroup({
      title : new FormControl(null, [Validators.required]),
      description : new FormControl(null, [Validators.required]),
      category : new FormControl(null, [Validators.required]),
      author : new FormControl(null, [Validators.required]),
      price : new FormControl(null, [Validators.required]),
      imageUrl : new FormControl(null, [Validators.required])
    })
  }

  get title(){
    return this.bookForm.get(['title']) as FormControl
  }

  get description(){
    return this.bookForm.get(['description']) as FormControl
  }

  get category(){
    return this.bookForm.get(['category']) as FormControl
  }

  get author(){
    return this.bookForm.get(['author']) as FormControl
  }

  get price(){
    return this.bookForm.get(['price']) as FormControl
  }

  get imageUrl(){
    return this.bookForm.get(['imageUrl']) as FormControl
  }

  onAddBook(){
    if(this.bookForm.valid){
      let AddObj : IBook = {
        ...this.bookForm.value
      }
      this._bookService.createBooks(AddObj).subscribe({
        next: data => {
          console.log(data);
          
          this._bookService.setCreateBook({...AddObj, id : data.name})
          this.bookForm.reset()
        }
      })
    }
  }

  editId !: string
  onEditBook(){
    this._bookService.editObs$.subscribe({
      next: data => {
        this.bookForm.patchValue(data)
        this.isInEditMode = true
        this.editId = data.id
        this._snackBar.openSnackbar(`The Data Patched Successfully!!!`)
      },
      error: err => {
        console.log(err);
        
      }
    })
  }

  onUpdate(){
    if(this.bookForm.valid){
      let updatedObj : IBook = {...this.bookForm.value, id : this.editId}
      this._bookService.updateBook(updatedObj).subscribe({
        next: data => {
          this._bookService.setUpdate(updatedObj)
          this.isInEditMode = false
          this.bookForm.reset()
        },
        error: err => {
          console.log(err);
          
        }
      })
    }
  }

}
