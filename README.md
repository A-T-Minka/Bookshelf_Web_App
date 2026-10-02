# BUILD YOUR BOOKSHELF!
## Book Tracker

My application is designed to be a booklist. It will allow you to add and remove books from your personal bookshelf based on what you are reading or want to read. Then you will be able to sort through you books and gather different pieces of information to help you decide what to read next! Books contain information such as title, author, genre, year, rating, target age category, and reading status. Age category documents the intended audience of the book and reading status documents your progress with the book reading (ex. not started, in progress, finished).

I interviewed my sister who is an avid reader and asked her what kind of features she would like in a virtual bookshelf. She suggested being able to filter your bookshelf by genre and also to have the age group given for each group. I have implemented these features in the functions.

## User Story 1: add books to shelf

### Statement: 
As a finder of a new book, I want to add it to my bookshelf, so that I have access to it and its details..
### Success criteria:
- Given that the new book has all the details needed (title, author, genre, year, rating, ageCategory, readStatus), when I use the addBook function then my new book will be added to a new bookshelf that contains any other books I have on my bookshelf as well.
### Error Criteria: 
- Given a book that I already have on my shelf, when I try to add it, the asserts will catch it and the function will halt as it throws an error.
- Given a book missing its author or any other criteria, when I try to make the book with makeBook so that I can add the book to my shelf the asserts will catch it and the function will halt.


## User Story 2: change reading status of a book

### Statement: 
As a reader of an existing book, I want to change its status, so that I know I have started reading it already or that I have completed it.
### Success criteria:
- Given that the book has status of "not started", when I use the updateStatus function with "in progress", then the book status will be updated to "in progress".
### Error Criteria: 
- Given a book that has status of "in progress", when I try to use the updateStatus function with "in progress", then nothing will change (the book remains unchanged).
- Given a book that has status of "finished", when I try to use the updateStatus function with "in progress", then the assert will produce an error because you are not allowed to go from a "finished" book to an "in progress" books.


## User Story 3: view my bookshelf

### Statement: 
As a reader with an existing bookshelf, I want to be able to view the books in my bookshelf so that I know what I have to read or have been reading. 
### Success criteria:
- Given that my bookshelf has ten books total, when I use the viewShelf function then I will see all the books, including their various infomation fields.
- Given that there are non books in my bookshelf, when I use the viewShelf function I will see an empty bookshelf with no books in it. 
### Error Criteria: 
- Given a bookshelf with duplicate books, I will not be able to view it because it will not be allowed to become a valid bookshelf under the addBooks/makeBookshelf functions. 


## User Story 4: analyze bookshelf

### Statement: 
As a reader with an existing bookshelf, I would want to know how many books of a given genre I have, so that I can see what kind of books I tend to read. I would also be interested in finding out which books are for different age categories. 
### Success criteria:
- Given that the bookshelf has 10 books total and 3 books are romances, when I use the countGenre function with romance, then the function will return me a number giving the count of romance books which is in this case 3.
-  Given that the bookshelf has 10 books total and doesn't have a book that has genre "romance", when I try to use the countGenre function with "romance", then I will receive a count of zero.
-  - Given that the bookshelf has 10 books total and 3 books are for children, when I use the selectAge function with "child", then the function will return me a list of the 3 Books that are for children.
-  Given that the bookshelf has 10 books total and doesn't have a book that are for children, when I try to use the selectAge function with "child", then I will receive an empty array with no books in it.
### Error Criteria: 
- NA: the Genre is already validated by the datatype and functions on the assumption that all Bookshelves are made through makeBookshelf and thus are valid.
- NA: the ageCategory is already validated by the datatype and functions on the assumption that all Bookshelves are made through makeBookshelf and thus are valid.


### Project Specification

The project specifications can be found in [ELMS](https://elms.ltic.ubc.ca/#/2026w1/cpsc-210/project).

### Repository Mechanics

The mechanics of working with this repository can be found in [DEV.md](DEV.md).

For Phase 1 you will mainly edit this file and add new model files to your `src/` directory and test files in your `test/` directory.Most of the provided files will be used in Phase 2 and Phase 3 (specifically the Framework files, described in [FRAMEWORK.md](FRAMEWORK.md)). 

