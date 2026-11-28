
import { Router } from 'express';

import {
    mockingUsers,
    mockingPets,
    generateData
} from '../controllers/mocks.controller.js';

const router = Router();

router.get('/mockingusers', mockingUsers);

router.get('/mockingpets', mockingPets);

router.post('/generateData', generateData);

export default router;
