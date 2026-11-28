
import { generateUsers, generatePets } from '../mocks/mocking.js';
import userModel from '../models/user.model.js';
import petModel from '../models/pet.model.js';

export const getMockUsers = () => {
    return generateUsers(50);
};

export const getMockPets = () => {
    return generatePets(100);
};

export const generateAndInsertData = async (users, pets) => {
    const generatedUsers = generateUsers(users);
    const generatedPets = generatePets(pets);

    const insertedUsers = generatedUsers.length
        ? await userModel.insertMany(generatedUsers)
        : [];

    const insertedPets = generatedPets.length
        ? await petModel.insertMany(generatedPets)
        : [];

    return {
        users: insertedUsers.length,
        pets: insertedPets.length
    };
};
