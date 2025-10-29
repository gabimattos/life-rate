import { SerieService } from "../../domain/service/serie.service";

export class SerieController{
    
    private service = new SerieService();

    async getAll(req, res){
        const allSeries = await this.service.getAllSeries();
        return res.send("List of series");
    }

    async getById(req, res){
        const { id } = req.params;
        const serie = await this.service.getSerieById(id);
        return res.send(`Serie with ID: ${id}`);
    }

    async create(req, res){
        const { title, author } = req.body;
        const newSerie = await this.service.createSerie(title, author);
        return res.send(`Created serie: ${title} by ${author}`);
    }
}