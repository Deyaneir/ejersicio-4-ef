import express from 'express';
import { 
    getTecnicos, 
    createTecnico, 
    updateTecnico, 
    deleteTecnico 
} from '../controllers/tecnicoController.js';

const router = express.Router();

router.get('/', getTecnicos);
router.post('/', createTecnico);
router.put('/:id', updateTecnico);
router.delete('/:id', deleteTecnico);

export default router;