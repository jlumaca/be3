
import mongoose from 'mongoose';

import userModel from '../models/user.model.js';
import petModel from '../models/pet.model.js';
import adoptionModel from '../models/adoption.model.js';

// GET /api/adoptions
export const getAdoptions = async (req, res) => {
    try {
        const adoptions = await adoptionModel
            .find()
            .populate('owner', 'first_name last_name email')
            .populate('pet', 'name specie adopted');

        return res.status(200).json({
            status: 'success',
            payload: adoptions
        });

    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: 'Error al consultar las adopciones'
        });
    }
};

// POST /api/adoptions/:uid/:pid
export const createAdoption = async (req, res) => {
    const { uid, pid } = req.params;

    if (
        !mongoose.isValidObjectId(uid) ||
        !mongoose.isValidObjectId(pid)
    ) {
        return res.status(400).json({
            status: 'error',
            message: 'ID de usuario o mascota inválido'
        });
    }

    try {
        const user = await userModel.findById(uid);
        const pet = await petModel.findById(pid);

        if (!user || !pet) {
            return res.status(404).json({
                status: 'error',
                message: 'Usuario o mascota no encontrado'
            });
        }

        if (pet.adopted) {
            return res.status(409).json({
                status: 'error',
                message: 'La mascota ya fue adoptada'
            });
        }

        // Registrar la adopción
        const adoption = await adoptionModel.create({
            owner: uid,
            pet: pid
        });

        // Actualizar mascota
        pet.adopted = true;
        await pet.save();

        // Asociar mascota al usuario
        await userModel.updateOne(
            { _id: uid },
            { $addToSet: { pets: pet._id } }
        );

        return res.status(201).json({
            status: 'success',
            message: 'Adopción realizada correctamente',
            payload: adoption
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                status: 'error',
                message: 'La mascota ya tiene una adopción registrada'
            });
        }

        return res.status(500).json({
            status: 'error',
            message: 'Error interno al realizar la adopción'
        });
    }
};
