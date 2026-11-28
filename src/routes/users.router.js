
import { Router } from 'express';
import userModel from '../models/user.model.js';

const router = Router();

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     description: Retorna los usuarios almacenados en MongoDB, excluyendo el campo password.
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: Usuarios obtenidos correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *       500:
 *         description: Error interno al obtener los usuarios
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

// GET /api/users
router.get('/', async (req, res) => {
    try {
        const users = await userModel
            .find()
            .select('-password')
            .lean();

        return res.status(200).json({
            status: 'success',
            payload: users
        });

    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

export default router;
