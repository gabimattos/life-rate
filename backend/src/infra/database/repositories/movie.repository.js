import { PrismaClient} from '@prisma/client';

export const prisma = new PrismaClient();

export class MovieRepository{

    async findAll(req, res) {
        try{
            const movies = await prisma.movie.findMany();

            if(!movies || movies.length === 0){
                return res.status(201).json({ message: "No movies registered yet." });
            }
            res.status(201).json({ message: "All movies found", movies });

        } catch (error) {
            res.status(500).json({ error: "Error fetching movies" });
        }
    }

    async findById(req, res) {
        const id = req.body.id;
        const movie = await prisma.movie.findUnique({
            where: { id: id }
        });

        if(!movie){
            return res.status(404).json({ error: "movie not found" });
        }

        res.status(201).json({ message: "movie found", movie });

    }

    async findByTitle(req, res) {
        const id = req.body.title;
        const movie = await prisma.movie.findUnique({
            where: { title: id }
        });

        if(!movie){
            return res.status(404).json({ error: "movie not found" });
        }

        res.status(201).json({ message: "movie found by name", movie });

    }

    async create(req, res) {
        try{
            const movie = req.body;
            const newmovie = await prisma.movie.create({
                data: {
                    title: movie.title,
                    year: movie.year,
                    stream: movie.stream,
                    opinion: movie.opinion,
                    rate: movie.rate
                }
            })
    
            res.status(201).json(newmovie);
        } catch (error) {
            res.status(500).json({ error: "Error creating movie" });
        }
        
    }

}