import { Component, OnInit } from '@angular/core';
import { BooksService } from '../../services/books.service';
import { IBook } from '../../model/books';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-books-dashboard',
  templateUrl: './books-dashboard.component.html',
  styleUrls: ['./books-dashboard.component.scss']
})
export class BooksDashboardComponent implements OnInit {
  booksArr !: IBook[]
  constructor(
    private _booksService : BooksService,
    private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.getFetchBook()
    this.onAddBook()
    this.onRemove()
    this.onUpdate()
  }

  getFetchBook(){
    this._booksService.fetchBooks().subscribe({
      next: data => {
        console.log(data)
        this.booksArr = data
      },error: err => {
        console.log(err);
        
      }
    })
  }

  trackById(index : number, book : IBook){
    return book.id
  }

  onAddBook(){
    this._booksService.createBookObs$.subscribe({
      next: data => {
        console.log(data)
        this.booksArr.unshift(data)
        this._snackBar.openSnackbar(`The Book Named "${data.title}" Added Successfully!!!`)
      }
    })
  }

  onRemove(){
    this._booksService.removeObs$.subscribe({
      next: data => {
        let getIndex = this.booksArr.findIndex(b => b.id === data)
        this.booksArr.splice(getIndex, 1)
        this._snackBar.openSnackbar(`The Book Removed SuccessFully!!!`)
      },
      error: err =>{
        console.log(err);
        
      }
    })
  }

  onUpdate(){
    this._booksService.updateObs$.subscribe({
      next : data => {
        let getIndex = this.booksArr.findIndex(b => b.id === data.id)
        this.booksArr[getIndex] = data
        this._snackBar.openSnackbar(`The Book Named "${data.title}" Updated Successfully!!!`)
      }
    })
  }

}
