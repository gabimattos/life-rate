import { BookService } from "../../domain/service/book.service.js";

export class BookController {

    service = new BookService();
    
    async create(req, res){
        console.log("Starting book creation...");
        return this.service.createBook(req, res);
    }

    async getAll(req, res){
        console.log("Getting all books...");
        return this.service.getAllBooks(req, res);  
    }

    async getById(req, res){
        console.log("Getting book by id...");
        await this.service.getBookById(req, res);
    }

    async getByTitle(req, res){
        console.log("Getting book by title...");
        await this.service.getBookByTitle(req, res);
    }
}