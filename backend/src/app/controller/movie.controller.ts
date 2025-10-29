export class MovieController{
    async getAll(req, res){
        return res.send("List of movies");
    }

    async getById(req, res){
        const { id } = req.params;
        return res.send(`Movie with ID: ${id}`);
    }

    async create(req, res){
        const { title, author } = req.body;
        return res.send(`Created movie: ${title} by ${author}`);
    }
}