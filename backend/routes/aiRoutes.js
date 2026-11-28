import express from 'express';
import { handleAIChat } from '../controllers/aiController.js';
import { optionalProtect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/chat', optionalProtect, handleAIChat);

export default router;
