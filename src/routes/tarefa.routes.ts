import { Router } from 'express';
import tarefaController from '../controllers/tarefa.controller';


const router = Router();

router.get('/', tarefaController.listarTarefas);
router.get('/:id', tarefaController.buscarTarefaPorId);
router.post('/', tarefaController.criarTarefa);
router.put('/:id', tarefaController.atualizarTarefa);
router.delete('/:id', tarefaController.deletarTarefa);

export default router;