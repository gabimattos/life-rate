export class BookController{
    
    async getAll(req, res){
        return res.send("List of books");
    }

    async getById(req, res){
        const { id } = req.params;
        return res.send(`Book with ID: ${id}`);
    }

    async create(req, res){
        const { title, author } = req.body;
        return res.send(`Created book: ${title} by ${author}`);
    }
}