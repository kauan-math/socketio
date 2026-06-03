import {Router} from 'express';

import messageController from './controllers/message';

const router = Router();

router.get("/", (request, response) => response.json("Hello World!"));

// Rotas de Mensagem

router.post("/message", messageController.create);

export default router;