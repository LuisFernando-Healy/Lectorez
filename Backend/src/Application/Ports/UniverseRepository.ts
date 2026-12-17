import { Universe } from "../../Domain/Universe.js";

export interface UniverseRepository{

    save(universe:Universe) : Promise<Universe>
    findAll(): Promise<Universe[]>
    deleteByID(id:string):Promise<boolean>



}