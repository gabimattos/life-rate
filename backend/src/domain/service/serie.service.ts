import { SerieRepository } from "../../infra/database/repositories/serie.repository";


export class SerieService {

    private repository = new SerieRepository();
    
    async getAllSeries(){
        try{
            const series = this.repository.findAll();
            return series;
        } catch(error){
            throw new Error("Error fetching series");
        }
    }

    async getSerieById(id: string){
        try{
            const serie = this.repository.findById(id);
            return serie;
        } catch(error){
            throw new Error("Error fetching series");
        }
     }

    async createSerie(title: string, author: string){
        try{
            const newSerie = this.repository.create (title, author );
            return newSerie;
        } catch(error){
            throw new Error("Error fetching series");
        }
    }
}