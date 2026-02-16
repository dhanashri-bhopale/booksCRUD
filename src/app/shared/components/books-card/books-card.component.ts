import { Component, Input, OnInit } from '@angular/core';
import { IBook } from '../../model/books';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { BooksService } from '../../services/books.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-books-card',
  templateUrl: './books-card.component.html',
  styleUrls: ['./books-card.component.scss']
})
export class BooksCardComponent implements OnInit {
  @Input() book !: IBook

  constructor(
    private _matDialog : MatDialog,
    private _bookService : BooksService
  ) { }

  ngOnInit(): void {
  }

  onRemove(id : string){
    let matConfig = new MatDialogConfig()
    matConfig.width = '450px'
    matConfig.disableClose = true
    matConfig.data = `Are you Sure, You Want To Remove This Book with Id <strong>${id}</strong>`

    this._matDialog.open(GetConfirmComponent, matConfig).afterClosed().subscribe(res => {
      if(res){
        this._bookService.removeBook(id).subscribe({
          next: data => {
            console.log(data);
            this._bookService.setRemove(id)
          },error: err => {
            console.log(err);
            
          }
        })
      }
    })
  }

  onEdit(book: IBook){
    this._bookService.setEdit(book)
  }

}
