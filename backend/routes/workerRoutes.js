import express from 'express';
import {
  getWorkerJobs,
  respondToJob,
  updateWorkerJobStatus
} from '../controllers/workerController.js';

const router = express.Router();

router.get('/jobs', getWorkerJobs);
router.patch('/jobs/:id/respond', respondToJob);
router.patch('/jobs/:id/status', updateWorkerJobStatus);

export default router;
