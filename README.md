# BUILD YOUR BOOKSHELF!
## Book Tracker

My application is designed to be a booklist. It will allow you to add and remove books from your personal bookshelf based on what you are reading or want to read. Then you will be able to sort through you books and gather different pieces of information to help you decide what to read next! Books contain information such as title, author, genre, year, rating, target age category, and reading status. Age category documents the intended audience of the book and reading status documents your progress with the book reading (ex. not started, in progress, finished).

## User Interview

I interviewed my sister who is an avid reader and asked her what kind of features she would like in a virtual bookshelf. She suggested being able to filter your bookshelf by genre and also to have the age group given for each group. I have implemented these features in the functions. The details are more closely described in the User Stories below.


## User Stories

### User Story 1: add books to shelf

#### Statement: 
As a finder of a new book, I want to add it to my bookshelf, so that I have access to it and its details..
#### Success criteria:
- Given that the new book has all the details needed (title, author, genre, year, rating, ageCategory, readStatus), when I use the addBook function then my new book will be added to a new bookshelf that contains any other books I have on my bookshelf as well.
#### Error Criteria: 
- Given a book that I already have on my shelf, when I try to add it, the asserts will catch it and the function will halt as it throws an error.
- Given a book missing its author or any other criteria, when I try to make the book with makeBook so that I can add the book to my shelf the asserts will catch it and the function will halt.


### User Story 2: change reading status of a book

#### Statement: 
As a reader of an existing book, I want to change its status, so that I know I have started reading it already or that I have completed it.
#### Success criteria:
- Given that the book has status of "not started", when I use the updateStatus function with "in progress", then the book status will be updated to "in progress".
#### Error Criteria: 
- Given a book that has status of "in progress", when I try to use the updateStatus function with "in progress", then nothing will change (the book remains unchanged).
- Given a book that has status of "finished", when I try to use the updateStatus function with "in progress", then the assert will produce an error because you are not allowed to go from a "finished" book to an "in progress" books.


### User Story 3: view my bookshelf

#### Statement: 
As a reader with an existing bookshelf, I want to be able to view the books in my bookshelf so that I know what I have to read or have been reading. 
#### Success criteria:
- Given that my bookshelf has ten books total, when I use the viewShelf function then I will see all the books, including their various infomation fields.
- Given that there are non books in my bookshelf, when I use the viewShelf function I will see an empty bookshelf with no books in it. 
#### Error Criteria: 
- Given a bookshelf with duplicate books, when I use the viewShelf function, then I will not be able to view it because it could not go correctly through the addBooks/makeBookshelf functions. 



### User Story 4: analyze bookshelf

#### Statement: 
As a reader with an existing bookshelf, I would want to know how many books of a given genre I have, so that I can see what kind of books I tend to read. I would also be interested in finding out which books are for different age categories. 
#### Success criteria:
- Given that the bookshelf has 10 books total and 3 books are romances, when I use the countGenre function with romance, then the function will return me a number giving the count of romance books which is in this case 3.
-  Given that the bookshelf has 10 books total and doesn't have a book that has genre "romance", when I try to use the countGenre function with "romance", then I will receive a count of zero.
-  Given that the bookshelf has 10 books total and 3 books are for children, when I use the selectAge function with "child", then the function will return me a list of the 3 Books that are for children.
-  Given that the bookshelf has 10 books total and doesn't have a book that are for children, when I try to use the selectAge function with "child", then I will receive an empty array with no books in it.
#### Error Criteria: 
- Given a genre or ageCategory that doesn't exist, when you try to use it as a function input, the typechecker will catch it and the function will not run/work. 


### User Story 5: save data
#### Statement:
As a reader with an existing bookshelf, I want my bookshelf to be saved in the current condition, so that my data is preserved and I can come back to it later.
#### Success criteria:
- Given a bookshelf with 10 books, when I add a book that fulfills my invariant (no duplicate books), that book is saved to my bookshelf and the saved bookshelf contains all the books.
- Given a bookshelf with 10 books, when I add a book that fulfills my invariant (no duplicate books), that bookshelf now has eleven books
#### Error Criteria: 
- Given a bookshelf, when I try to add a book to the shelf that is already on the bookshelf, it will not be saved and an error will be thrown.


### User Story 6: save and reload data
#### Statement:
As a reader with an existing bookshelf, I want my bookshelf to be able to be reloaded, so that I can come back to it and reload at another time.
#### Success criteria:
- Given a bookshelf with 10 books, when I close the app and the reload it, my bookshelf should still contain 10 books.
- Given a bookshelf with 10 books, when I add a book that fulfills my invariant (no duplicate books), the next time that I load the bookshelf it will have eleven books.
#### Error Criteria: 
- Given a malformed saved file, when I try to reload it an error message will be shown and the shelf will not be loaded. 


### User Story 7: remove a book
#### Statement:
As a reader with an existing bookshelf, I want to be able to remove a book from my shelf, so that I can remove a book when I have finished read it or don't want to continue reading.
#### Success criteria:
- Given a bookshelf with 10 books, when I remove a book, I should get a bookshelf containing 9 books.
- Given a bookshelf with 10 books, when I remove a book, next time I load it it should only contain 9 books.
- Given a boook that doesn't exist, when I try to remove a book, no changes will occur but the same bookshelf will appear.
#### Error Criteria: 
- When missing a title to search for, when I try to remove it an error message will show.


### User Story 8: average rating
#### Statement:
As a reader with an existing bookshelf, I want to be able to get the average rating of my shelf, so that I can see if my reading list is made up of high quality literature.
#### Success criteria:
- Given a bookshelf with 3 books rated 4 3 2 respectively, when I get the average I should be returned the number 3.
- Given a bookshelf with 0 books, when I try to get the rating it will automatically return a rating of 0 (will not divide by 0).
#### Error Criteria: 

## Final Design
This system has two main classes - Book and Bookshelf. 
A book contains a title, an author, a genre, a year, an age categfory and a reading status. The invariant it enforces is that title and author must be included, that year cannot be in the future, rating must be between 1-5 and genre, age cateogry and status are each a value from their respective types. Because the fields are private, there is a getter for each field. The only other method besides the constructor is the change status method which is usable through the HTTP requests.
A bookshelf has a list of Books within it as its field and enforces the no duplicate books invariant.
Bookshelf methods: 
- duplicate books check
- addBook (adds a new non-duplicate book to shelf)
- viewShelf (allows you to view the shelf, while keeping the fields inaccessible to external changes)
- countGenre (counts books of a given genre)
- selectAge (selects books that have a given age category)
- averageRating (gets the average rating of your whole shelf)
- removeBooks (removes a book after finding it by title)
  
These methods cover all the user stories given above. They are then given an endpoint and HTTP method as part of the REST API backend structure, that can receive a request, complete the requested task, and then send back the data as JSON (if successful - otherwise you will get an HTTP error code and a message to tell you what went wrong). This JSON data is persisted to a JSON file, which allows you to reload the page without losing you current shelf or books. The requested information is the able to be viewed on the webpage by the user, including any errors. 
On the frontend side, fetch() is used to send the reuest with the HTTP method that is then received by the appropriate endpoint, allowing the process above to take place and the desired data to be returned to the user.
#### Design Strengths
- Invariants are enforced in each class, meaning I don't have to worry about them later.
- Wouldn't be very difficult to add a new method to bookshelf and a new endpoint for more functionality
#### Design Weaknesses
- Modifications to the Book class would cause problems in the Bookshelf functionality, so this design doesn't really allow for change in Book
- Right now it is setup to only hold one bookshelf at a time, instead of allowing you to have multiple shelfs, each with some kind of identifier




## Demo Video
https://youtu.be/0BC4v7qGoEk


### Project Specification

The project specifications can be found in [ELMS](https://elms.ltic.ubc.ca/#/2026w1/cpsc-210/project).

### Repository Mechanics

The mechanics of working with this repository can be found in [DEV.md](DEV.md).

For Phase 1 you will mainly edit this file and add new model files to your `src/` directory and test files in your `test/` directory.Most of the provided files will be used in Phase 2 and Phase 3 (specifically the Framework files, described in [FRAMEWORK.md](FRAMEWORK.md)). 

