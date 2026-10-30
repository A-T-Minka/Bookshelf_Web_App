#API Contract Overview

### GET /books
- allows you to view the books in your bookshelf

*Parameters: none
*Success: `200` with `Book[]`
* Errors: N/A


### POST /add
- allows you to add a book to a shelf

*Paramenters: none
*Body: {title: string, author: string, genre: Genre, year: number, rating:number, ageCategory: Category, readStatus: Status}
*Success: `201` with Book[], the updated bookshelf
*Errors:
 * `500` with "could not save" (saving of bookshelf didn't work)
 * `400` with "body not valid" (body has bad shape or invalid data)
 * `409` with error.message (when book is already in shelf)


### PUT /status
- updates status of a book
  
* Parameters: none
* Body `{title: string, author: string, readStatus: Status}
* Success: `200` with the updated status in the book
* Errors:
 * `500` with "could not save" (saving of bookshelf didn't work)
 * `400` with "body not valid" (body has bad shape or invalid data)
 * `404` with "book not found" (when book is not found)


### GET /genre
- updates status of a book
  
* Parameters: `genre` query (the genre we are looking for)
* Success: `200` with number of books with that genre
* Errors:
 * `400` with "not valid" (genre is invalid or missind)


### GET /age
- updates status of a book
  
* Parameters: `ageCategory` query (the ageCategory we are looking for)
* Success: `200` with Book[] of boooks with that ageCategory
* Errors:
 * `400` with "not valid" (ageCategory is missing or invalid)



