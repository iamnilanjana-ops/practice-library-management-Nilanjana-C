/* . Step 1: Create a Base Class
○ Define a class LibraryItem to represent shared properties
(title, id, isAvailable) and methods (e.g., checkOut() and
returnItem()).
*/
// Base class
class LibraryItem {
    constructor(title, id) {
        this.title = title;
        this.id = id;
        this.isAvailable = true; // default availability
    }

    checkOut() {
        if (this.isAvailable) {
            this.isAvailable = false;
            console.log(`${this.title} has been checked out.`);
        } else {
            console.log(`${this.title} is already checked out.`);
        }
    }

    returnItem() {
        this.isAvailable = true;
        console.log(`${this.title} has been returned.`);
    }
}
/*
Step 2: Extend the Base Class
○ Create child classes Book, DVD, and Magazine that inherit from
LibraryItem.
○ Add unique properties and methods for each child class:
■ Book: Add properties like author and genre.
■ DVD: Add properties like director and duration.
■ Magazine: Add properties like issueNumber and publisher.
*/
// Book class
class Book extends LibraryItem {
    constructor(title, id, author, genre) {
        super(title, id); // call base class constructor
        this.author = author;
        this.genre = genre;
    }

    displayInfo() {
        console.log(`Book: ${this.title}, Author: ${this.author}, Genre: ${this.genre}`);
    }
}

// DVD class
class DVD extends LibraryItem {
    constructor(title, id, director, duration) {
        super(title, id);
        this.director = director;
        this.duration = duration; // in minutes
    }

    displayInfo() {
        console.log(`DVD: ${this.title}, Director: ${this.director}, Duration: ${this.duration} mins`);
    }
}

// Magazine class
class Magazine extends LibraryItem {
    constructor(title, id, issueNumber, publisher) {
        super(title, id);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }

    displayInfo() {
        console.log(`Magazine: ${this.title}, Issue: ${this.issueNumber}, Publisher: ${this.publisher}`);
    }
}
/*
3. Step 3: Instantiate Objects
○ Create instances of each class and test the shared and unique
methods.
*/
// Creating objects
const book1 = new Book("The Great Gatsby", 101, "F. Scott Fitzgerald", "Fiction");
const dvd1 = new DVD("Inception", 201, "Christopher Nolan", 148);
const magazine1 = new Magazine("National Geographic", 301, 202, "NatGeo Society");

// Displaying unique info
book1.displayInfo();
dvd1.displayInfo();
magazine1.displayInfo();
/*
4. Step 4: Test the Inheritance
○ Use inherited methods like checkOut() and returnItem() to
manage the availability of items.
○ Test accessing and displaying unique properties of each child
class*/
// Testing shared methods
book1.checkOut();      // The Great Gatsby has been checked out.
book1.checkOut();      // The Great Gatsby is already checked out.
book1.returnItem();    // The Great Gatsby has been returned.
book1.checkOut();      // The Great Gatsby has been checked out.

dvd1.checkOut();       // Inception has been checked out.
dvd1.returnItem();     // Inception has been returned.

magazine1.checkOut();  // National Geographic has been checked out.
