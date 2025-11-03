import { MovieService } from "../../domain/service/movie.service.js";

 export class MovieController{

    service = new MovieService();

    async create(req, res){
        console.log("Starting movie creation...");
        return this.service.createmovie(req, res);
    }

    async getAll(req, res){
        console.log("Getting all movies...");
        return this.service.getAllmovies(req, res);
    }

    async getById(req, res){
        console.log("Getting movie by id...");
        return this.service.getmovieById(req, res);
    }

    async getByTitle(req, res){
        console.log("Getting movie by title...");
        return this.service.getmovieByTitle(req, res);
    }


}