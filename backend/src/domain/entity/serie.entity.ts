export class Serie {
    id: string;
    title: string;
    year: number;
    rate: number;
    director: string;
    
    constructor(id: string, title: string, year: number, rate: number, director: string) {
        this.id = id;
        this.title = title;
        this.year = year;
        this.rate = rate;
        this.director = director;
    }
}