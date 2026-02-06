import { Router } from 'express';
import { getAllTasks, createTask, deleteTask } from '../controllers/taskController';
import { protect } from '../controllers/authController';

const router = Router();

router.use(protect);

router
  .route('/')
  .get(getAllTasks)
  .post(createTask);

router.route('/:id').delete(deleteTask);

export default router;
