import { RestaurantRepository } from "../../infra/database/repositories/restaurant.repository.js";

export class RestaurantService {

    repository = new RestaurantRepository();
    
    async getAllRestaurants(req, res){
        try{
            return this.repository.findAll(req, res);
        }
        catch(error){
            throw new Error("Error fetching restaurants");
        }
    }

    async getRestaurantById(req, res){
        try{
            return this.repository.findById(req, res);
        }
        catch(error){
            throw new Error("Error fetching restaurant by ID");
        }
    }

    async createRestaurant(req, res){
        try{
            return this.repository.create(req, res);
        }
        catch(error){
            throw new Error("Error creating restaurant");
        }
    }

    async getRestaurantByTitle(req, res){
        try{
            return this.repository.findByTitle(req, res);
        }
        catch(error){
            throw new Error("Error fetching restaurant by title");
        }
    }
}