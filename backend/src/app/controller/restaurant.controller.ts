export class RestaurantController {
    async getAll(req, res){
        return res.send("List of restaurants");
    }
    
    async getById(req, res){
        const { id } = req.params;
        return res.send(`Restaurant with ID: ${id}`);
    }

    async create(req, res){
        const { name, location } = req.body;
        return res.send(`Created restaurant: ${name} at ${location}`);
    }
}