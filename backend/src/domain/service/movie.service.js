import { MovieRepository } from "../../infra/database/repositories/movie.repository.js";

export class MovieService {
    
    repository = new MovieRepository();
    
    async getAllmovies(req, res){
        try{
            return this.repository.findAll(req, res);
        }
        catch(error){
            throw new Error("Error fetching movies");
        }
    }

    async getmovieById(req, res){
        try{
            return this.repository.findById(req, res);
        }
        catch(error){
            throw new Error("Error fetching movie by ID");
        }
    }

    async createmovie(req, res){
        try{
            return this.repository.create(req, res);
        }
        catch(error){
            throw new Error("Error creating movie");
        }
    }

    async getmovieByTitle(req, res){
        try{
            return this.repository.findByTitle(req, res);
        }
        catch(error){
            throw new Error("Error fetching movie by title");
        }
    }
}