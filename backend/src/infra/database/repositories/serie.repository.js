import { PrismaClient} from '@prisma/client';

export const prisma = new PrismaClient();

export class SerieRepository{

    async findAll(req, res) {
        try{
            const series = await prisma.serie.findMany();
            if(!series || series.length === 0){
                return res.status(201).json({ message: "No series registered yet." });
            }
            
            res.status(201).json({ message: "All series found", series });

        } catch (error) {
            res.status(500).json({ error: "Error fetching series" });
        }
    }

    async findById(req, res) {
        const id = req.body.id;
        const serie = await prisma.serie.findUnique({
            where: { id: id }
        });

        if(!serie){
            return res.status(404).json({ error: "Serie not found" });
        }

        res.status(201).json({ message: "Serie found", serie });

    }

    async findByTitle(req, res) {
        const id = req.body.title;
        const serie = await prisma.serie.findUnique({
            where: { title: id }
        });

        if(!serie){
            return res.status(404).json({ error: "Serie not found" });
        }

        res.status(201).json({ message: "Serie found by name", serie });

    }

    async create(req, res) {
        try{
            const serie = req.body;
            const newSerie = await prisma.serie.create({
                data: {
                    title: serie.title,
                    year: serie.year,
                    stream: serie.stream,
                    opinion: serie.opinion,
                    rate: serie.rate
                }
            })
    
            res.status(201).json(newSerie);
        } catch (error) {
            res.status(500).json({ error: "Error creating serie" });
        }
        
    }

}