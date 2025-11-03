import { BookRepository } from "../../infra/database/repositories/book.repository.js";

export class BookService{

    repository = new BookRepository();
    
    async getAllBooks(req, res){
        try{
            return this.repository.findAll(req, res);
        }
        catch(error){
            throw new Error("Error fetching books");
        }
    }

    async getBookById(req, res){
        try{
            return this.repository.findById(req, res);
        }
        catch(error){
            throw new Error("Error fetching book by ID");
        }
    }

    async createBook(req, res){
        try{
            return this.repository.create(req, res);
        }
        catch(error){
            throw new Error("Error creating book");
        }
    }

    async getBookByTitle(req, res){
        try{
            return this.repository.findByTitle(req, res);
        }
        catch(error){
            throw new Error("Error fetching book by title");
        }
    }
}