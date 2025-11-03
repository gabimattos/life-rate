import { PrismaClient} from '@prisma/client';

export const prisma = new PrismaClient();

export class RestaurantRepository{

    async findAll(req, res) {
        try{
            const restaurants = await prisma.restaurant.findMany();

            if(!restaurants || restaurants.length === 0){
                return res.status(201).json({ message: "No restaurants registered yet." });
            }

            res.status(201).json({ message: "All restaurants found", restaurants });

        } catch (error) {
            res.status(500).json({ error: "Error fetching restaurants" });
        }
    }

    async findById(req, res) {
        const id = req.body.id;
        const restaurant = await prisma.restaurant.findUnique({
            where: { id: id }
        });

        if(!restaurant){
            return res.status(404).json({ error: "Restaurant not found" });
        }

        res.status(201).json({ message: "Restaurant found", restaurant });

    }

    async findByName(req, res) {
        const id = req.body.name;
        const restaurant = await prisma.restaurant.findUnique({
            where: { name: id }
        });

        if(!restaurant){
            return res.status(404).json({ error: "Restaurant not found" });
        }
        res.status(201).json({ message: "Restaurant found by name", restaurant });

    }

    async create(req, res) {
        try{
            const restaurant = req.body;

            const newRestaurant = await prisma.restaurant.create({
                data: {
                    name: restaurant.name,
                    type: restaurant.type,
                    opinion: restaurant.opinion,
                    rate: restaurant.rate
                }
            })
    
            res.status(201).json(newRestaurant);
        } catch (error) {
            res.status(500).json({ error: "Error creating restaurant" });
        }
        
    }

}