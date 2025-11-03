export class Serie {
    id: string;
    title: string;
    year: number;
    rate: number;
    stream: string;
    
    constructor(id: string, title: string, year: number, rate: number, stream: string) {
        this.id = id;
        this.title = title;
        this.year = year;
        this.rate = rate;
        this.stream = stream;
    }
}