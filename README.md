# BUILD YOUR BOOKSHELF!
## Book Tracker

My application is designed to be a booklist. It will allow you to add and remove books from your personal bookshelf based on what you are reading or want to read. Then you will be able to sort through you books and gather different pieces of information to help you decide what to read next! Books contain information such as title, author, genre, year, rating, target age category, and reading status. Age category documents the intended audience of the book and reading status documents your progress with the book reading (ex. not started, in progress, finished).

I interviewed my sister who is an avid reader and asked her what kind of features she would like in a virtual bookshelf. She suggested being able to filter your bookshelf by genre and also to have the age group given for each group. I have implemented these features in the functions.

## User Story 1: add books to shelf

### Statement: 
As a finder of a new book, I want to add it to my bookshelf, so that I have access to it and its details..
### Success criteria:
- Given that the new book has all the details needed (title, author, genre, year, rating, ageCategory, readStatus), when I use the addBook function then my new book will be added to the array containing any other books I have on my bookshelf.
### Error Criteria: 
- Given a book missing its author or any other criteria, when I try to add the book to my shelf I will receive an error message and it will not add to the shelf.
- Given a boook that I already have on my shelf, when I try to add it, I will receive an error message and it will not add to the shelf.


## User Story 2: change reading status of a book

### Statement: 
As a reader of an existing book, I want to change its status, so that I know I have started reading it already or that I have completed it.
### Success criteria:
- Given that the new book has status of "not started", when I use the updateStatus function with "in progress", then the book status will be updated to "in progress.
### Error Criteria: 
- Given a book that has status of "in progress", when I try to use the updateStatus function with "in progress", then I will receive an error message and nothing will change (the book remains unchanged).


## User Story 3: select books by reading status criteria

### Statement: 
As a reader with an existing bookshelf, I want to return books by status, so that I can see which books I have not started, or are in progress, or i have finished.
### Success criteria:
- Given that the bookshelf has 10 books total and 3 books have status of "not started", when I use the sortBooks function with "not started", then the function will return me a new bookshelf with only the three books that have the correct status.
### Error Criteria: 
- Given that the bookshelf has 10 books total and doesn't have a book that has status of "in progress", when I try to use the sortBooks function with "in progress", then I will receive an error message so that I know I am not currently reading any of those books.


## User Story 3: count how many books from a specfic genre

### Statement: 
As a reader with an existing bookshelf, I want to know how many books of a given genre I have, so that I can see what kind of books I tend to read.
### Success criteria:
- Given that the bookshelf has 10 books total and 3 books are romances, when I use the countGenre function with romance, then the function will return me a number giving the count of romance books which is in this case 3.
-  Given that the bookshelf has 10 books total and doesn't have a book that has genre "romance, when I try to use the countGenre function with "romance", then I will receive a count of zero.
### Error Criteria: 
- Given a 



### Project Specification

The project specifications can be found in [ELMS](https://elms.ltic.ubc.ca/#/2026w1/cpsc-210/project).

### Repository Mechanics

The mechanics of working with this repository can be found in [DEV.md](DEV.md).

For Phase 1 you will mainly edit this file and add new model files to your `src/` directory and test files in your `test/` directory.Most of the provided files will be used in Phase 2 and Phase 3 (specifically the Framework files, described in [FRAMEWORK.md](FRAMEWORK.md)). 

