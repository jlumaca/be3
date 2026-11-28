
import {
    getMockUsers,
    getMockPets,
    generateAndInsertData
} from '../services/mocks.service.js';

// GET /api/mocks/mockingusers
export const mockingUsers = (req, res) => {
    try {
        const users = getMockUsers();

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
};

// GET /api/mocks/mockingpets
export const mockingPets = (req, res) => {
    try {
        const pets = getMockPets();

        return res.status(200).json({
            status: 'success',
            payload: pets
        });
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// POST /api/mocks/generateData
export const generateData = async (req, res) => {
    try {
        const { users, pets } = req.body ?? {};

        const validQuantity = (value) =>
            Number.isSafeInteger(value) &&
            value >= 0 &&
            value <= 10000;

        if (!validQuantity(users) || !validQuantity(pets)) {
            return res.status(400).json({
                status: 'error',
                message: 'users y pets deben ser enteros entre 0 y 10000'
            });
        }

        const inserted = await generateAndInsertData(users, pets);

        return res.status(201).json({
            status: 'success',
            message: 'Datos insertados correctamente',
            inserted
        });

    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};
