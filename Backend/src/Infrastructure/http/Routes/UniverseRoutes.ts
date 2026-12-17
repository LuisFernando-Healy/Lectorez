import { Router } from "express";
import { GetAllUniverse,CreateNewUniverse,DeleteUniverses } from "../Controllers/UniverseController.js";

const router = Router()
router.get('/',GetAllUniverse)
router.post('/',CreateNewUniverse)
router.delete('/:id',DeleteUniverses)

export default router;