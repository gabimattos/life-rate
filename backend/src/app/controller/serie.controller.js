import { SerieService } from "../../domain/service/serie.service.js";

export class SerieController{
    
    service = new SerieService();
    
    async create(req, res){
        console.log("Starting serie creation...");
        return this.service.createSerie(req, res);
    }

    async getAll(req, res){
        console.log("Getting all series...");
        return this.service.getAllSeries(req, res);  
    }

    async getById(req, res){
        console.log("Getting serie by id...");
        await this.service.getSerieById(req, res);
    }

    async getByTitle(req, res){
        console.log("Getting serie by title...");
        await this.service.getSerieByTitle(req, res);
    }

}