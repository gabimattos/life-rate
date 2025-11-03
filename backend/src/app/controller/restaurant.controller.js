import { RestaurantService } from "../../domain/service/restaurant.service.js";

export class RestaurantController {

    service = new RestaurantService();

    async create(req, res){
        console.log("Starting restaurant creation...");
        return this.service.createRestaurant(req, res);
    }

    async getAll(req, res){
        console.log("Getting all restaurants...");
        return this.service.getAllRestaurants(req, res);
    }
    
    async getById(req, res){
        console.log("Getting restaurant by id...");
        return this.service.getRestaurantById(req, res);
    }

    async getByName(req, res){
        console.log("Getting restaurant by name...");
        return this.service.getRestaurantByName(req, res);
    }

}