import { Injectable } from '@nestjs/common';

@Injectable()
export class BookService {

    // Create a boject to store 10 books.
    private books = [
        { id: 1, title: 'Book 1', author: 'Author 1', year: 2020 },
        { id: 2, title: 'Book 2', author: 'Author 2', year: 2021 },
        { id: 3, title: 'Book 3', author: 'Author 3', year: 2022 },
        { id: 4, title: 'Book 4', author: 'Author 4', year: 2023 },
        { id: 5, title: 'Book 5', author: 'Author 5', year: 2024 },
        { id: 6, title: 'Book 6', author: 'Author 6', year: 2025 },
        { id: 7, title: 'Book 7', author: 'Author 7', year: 2026 },
        { id: 8, title: 'Book 8', author: 'Author 8', year: 2027 },
        { id: 9, title: 'Book 9', author: 'Author 9', year: 2028 },
        { id: 10, title: 'Book 10', author: 'Author 10', year: 2029 }
    ];
    
    allBooks() {
        return this.books;
    }
}
