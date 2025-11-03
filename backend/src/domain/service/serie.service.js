import { SerieRepository } from "../../infra/database/repositories/serie.repository.js";


export class SerieService {

    repository = new SerieRepository();

    async createSerie(req, res){
        try{
            return this.repository.create(req, res);
            
        } catch(error){
            throw new Error("Error fetching series");
        }
    }
    
    async getAllSeries(req, res){
        try{
            return this.repository.findAll(req, res);

        } catch(error){
            throw new Error("Error fetching series");
        }
    }

    async getSerieById(req, res){
        try{
            return this.repository.findById(req, res);

        } catch(error){
            throw new Error("Error fetching series");
        }
    }

    async getSerieByTitle(req, res){
        try{
            return this.repository.findByTitle(req, res);
            
        } catch(error){
            throw new Error("Error fetching series");
        }
    }

    
}