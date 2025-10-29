// import { PrismaClient} from '@prisma/client';

// const prisma = new PrismaClient();

export class SerieRepository{

    async findAll(): Promise<any[]> {
        return [];
    }

    async findById(id: string): Promise<any | null> {
        return null;
    }

    async create(title: string, director: string): Promise<any> {
        return { id: "1", title, director };
    }

}