import { Router } from 'express';
import {
  getTasks,
  getTaskDetail,
  createTask,
  updateTask,
  deleteTask,
  clearCompleted,
} from '../controllers/taskController.js';

const router = Router();

router.get('/', getTasks);
router.post('/', createTask);
router.delete('/completed', clearCompleted);
router.get('/:id', getTaskDetail);
router.put('/:id', updateTask);
router.patch('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
