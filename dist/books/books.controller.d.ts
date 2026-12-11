import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(category?: string, page?: string, limit?: string): {
        data: import("./books.data").Book[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): {
        data: import("./books.data").Book[];
    };
    findOne(id: number): import("./books.data").Book;
    create(dto: CreateBookDto): import("./books.data").Book;
    update(id: number, dto: UpdateBookDto): import("./books.data").Book;
    remove(id: number): void;
}
