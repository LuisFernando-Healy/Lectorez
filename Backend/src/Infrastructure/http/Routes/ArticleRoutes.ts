import { Router } from 'express';
import { getAllArticles,createNewArticle,deleteArticle } from '../../../Infrastructure/http/Controllers/ArticleController.js'

const router = Router();
router.post('/',createNewArticle)
router.get('/',getAllArticles)
router.delete('/:id',deleteArticle)

export default router