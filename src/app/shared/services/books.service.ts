import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SpinnerService } from './spinner.service';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IBook } from '../model/books';

@Injectable({
  providedIn: 'root'
})
export class BooksService {

  private createBookSub : Subject<IBook> = new Subject<IBook>()
  createBookObs$ : Observable<IBook> = this.createBookSub.asObservable()

  private removeSUb : Subject<string> = new Subject<string>()
  removeObs$ : Observable<string> = this.removeSUb.asObservable()

  private editSub : Subject<IBook> = new Subject<IBook>()
  editObs$ : Observable<IBook> = this.editSub.asObservable()

  private updateSub : Subject<IBook> = new Subject<IBook>()
  updateObs$ : Observable<IBook> = this.updateSub.asObservable()

  constructor(
    private _httpClient : HttpClient,
    private _spinner : SpinnerService
  ) { }

  BASE_URL : string = environment.BASE_URL
  BOOKS_URL : string = `${this.BASE_URL}/books.json`

  fetchBooks() : Observable<any>{
    return this._httpClient.get<any>(this.BOOKS_URL).pipe(
      map((obj : any) => {
        let booksArr = []
        for (const key in obj) {
          booksArr.unshift({...obj[key], id : key})
        }
        return booksArr
      })
    )
  }

  createBooks(book : IBook) : Observable<any>{
    return this._httpClient.post<IBook>(this.BOOKS_URL, book)
  }

  setCreateBook(book : IBook){
    this.createBookSub.next(book)
  }

  removeBook(id: string) : Observable<string>{
    let REMOVE_URL : string = `${this.BASE_URL}/books/${id}.json`
    return this._httpClient.delete<string>(REMOVE_URL)
  }

  setRemove(id : string){
    this.removeSUb.next(id)
  }

  setEdit(book : IBook){
    this.editSub.next(book)
  }

  updateBook(book : IBook) : Observable<IBook>{
    let UPDATED_URL : string = `${this.BASE_URL}/books/${book.id}.json`
    return this._httpClient.patch<IBook>(UPDATED_URL, book)
  }

  setUpdate(book : IBook){
    this.updateSub.next(book)
  }
}
