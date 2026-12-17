import { Article } from "../../Domain/Article.js";

export interface ArticleRepository{
    save(article:Article) : Promise<Article>;
    findAll():Promise<Article[]>
    deletbyID(id:string):Promise<boolean>
}