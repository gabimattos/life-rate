import { PrismaClient} from '@prisma/client';

export const prisma = new PrismaClient();

export class BookRepository{

    async findAll(req, res) {
        try{
            const books = await prisma.book.findMany();

            if(!books || books.length === 0){
                return res.status(201).json({ message: "No books registered yet." });
            }

            res.status(201).json({ message: "All books found", books });

        } catch (error) {
            res.status(500).json({ error: "Error fetching books" });
        }
    }

    async findById(req, res) {
        const id = req.body.id;
        const book = await prisma.book.findUnique({
            where: { id: id }
        });

        if(!book){
            return res.status(404).json({ error: "Book not found" });
        }

        res.status(201).json({ message: "Book found", book });

    }

    async findByTitle(req, res) {
        const id = req.body.title;
        const book = await prisma.book.findUnique({
            where: { title: id }
        });

        if(!book){
            return res.status(404).json({ error: "Book not found" });
        }

        res.status(201).json({ message: "Book found by name", book });

    }

    async create(req, res) {
        try{
            const book = req.body;

            const newBook = await prisma.book.create({
                data: {
                    title: book.title,
                    author: book.author,
                    published: book.published,
                    type: book.type,
                    opinion: book.opinion,
                    rate: book.rate
                }
            })
    
            res.status(201).json(newBook);
        } catch (error) {
            res.status(500).json({ error: "Error creating book" });
        }
        
    }

}