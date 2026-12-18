import { BooksService } from './books.service';
import { type CreateBookDto, type UpdateBookDto, type QueryBooksDto, type SearchBooksDto } from './schemas/book.schema';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(query: QueryBooksDto): {
        data: import("./books.data").Book[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchBooksDto): {
        data: import("./books.data").Book[];
    };
    findOne(id: number): import("./books.data").Book;
    create(dto: CreateBookDto): import("./books.data").Book;
    update(id: number, dto: UpdateBookDto): import("./books.data").Book;
    remove(id: number): void;
}
