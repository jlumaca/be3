
import { expect } from 'chai';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

import app from '../src/app.js';
import userModel from '../src/models/user.model.js';
import petModel from '../src/models/pet.model.js';
import adoptionModel from '../src/models/adoption.model.js';

describe('Tests funcionales - Adoption Router', function () {

    this.timeout(60000);

    let mongoServer;
    let user;
    let pet;

    before(async function () {
        mongoServer = await MongoMemoryServer.create();

        await mongoose.connect(mongoServer.getUri());

        await adoptionModel.init();
    });

    beforeEach(async function () {
        await adoptionModel.deleteMany({});
        await userModel.deleteMany({});
        await petModel.deleteMany({});

        user = await userModel.create({
            first_name: 'Juan',
            last_name: 'Perez',
            email: 'juan@test.com',
            password: 'hash-de-prueba',
            role: 'user',
            pets: []
        });

        pet = await petModel.create({
            name: 'Firulais',
            specie: 'dog',
            adopted: false
        });
    });

    after(async function () {
        await mongoose.disconnect();

        if (mongoServer) {
            await mongoServer.stop();
        }
    });

    // TEST 1
    it('GET /api/adoptions devuelve un array vacío', async function () {

        const response = await request(app)
            .get('/api/adoptions');

        expect(response.status).to.equal(200);
        expect(response.body.status).to.equal('success');
        expect(response.body.payload).to.be.an('array');
        expect(response.body.payload).to.have.lengthOf(0);
    });

    // TEST 2
    it('POST registra correctamente una adopción', async function () {

        const response = await request(app)
            .post(`/api/adoptions/${user._id}/${pet._id}`);

        expect(response.status).to.equal(201);
        expect(response.body.status).to.equal('success');
        expect(response.body.payload).to.have.property('_id');

        // Comprobar mascota
        const updatedPet = await petModel.findById(pet._id);

        expect(updatedPet.adopted).to.equal(true);

        // Comprobar usuario
        const updatedUser = await userModel.findById(user._id);

        expect(
            updatedUser.pets.map(id => id.toString())
        ).to.include(pet._id.toString());

        // Comprobar adopción guardada
        const adoption = await adoptionModel.findOne({
            pet: pet._id
        });

        expect(adoption).to.not.equal(null);
        expect(adoption.owner.toString())
            .to.equal(user._id.toString());
    });

    // TEST 3
    it('GET devuelve las adopciones registradas', async function () {

        await adoptionModel.create({
            owner: user._id,
            pet: pet._id
        });

        const response = await request(app)
            .get('/api/adoptions');

        expect(response.status).to.equal(200);
        expect(response.body.payload).to.have.lengthOf(1);

        expect(response.body.payload[0].owner._id)
            .to.equal(user._id.toString());
    });

    // TEST 4
    it('POST rechaza identificadores inválidos', async function () {

        const response = await request(app)
            .post('/api/adoptions/usuario-invalido/mascota-invalida');

        expect(response.status).to.equal(400);
        expect(response.body.status).to.equal('error');
    });

    // TEST 5
    it('POST rechaza un usuario inexistente', async function () {

        const invalidUserId = new mongoose.Types.ObjectId();

        const response = await request(app)
            .post(`/api/adoptions/${invalidUserId}/${pet._id}`);

        expect(response.status).to.equal(404);
        expect(response.body.status).to.equal('error');
    });

    // TEST 6
    it('POST rechaza una mascota inexistente', async function () {

        const invalidPetId = new mongoose.Types.ObjectId();

        const response = await request(app)
            .post(`/api/adoptions/${user._id}/${invalidPetId}`);

        expect(response.status).to.equal(404);
        expect(response.body.status).to.equal('error');
    });

    // TEST 7
    it('POST rechaza una mascota ya adoptada', async function () {

        pet.adopted = true;
        await pet.save();

        const response = await request(app)
            .post(`/api/adoptions/${user._id}/${pet._id}`);

        expect(response.status).to.equal(409);
        expect(response.body.status).to.equal('error');
    });

    // TEST 8
    it('POST impide adoptar dos veces la misma mascota', async function () {

        const url = `/api/adoptions/${user._id}/${pet._id}`;

        const first = await request(app).post(url);
        const second = await request(app).post(url);

        expect(first.status).to.equal(201);
        expect(second.status).to.equal(409);

        const count = await adoptionModel.countDocuments({
            pet: pet._id
        });

        expect(count).to.equal(1);
    });

    // TEST 9
    it('GET responde 500 ante un error de base de datos', async function () {

        const originalFind = adoptionModel.find;

        try {
            adoptionModel.find = () => {
                throw new Error('Error simulado');
            };

            const response = await request(app)
                .get('/api/adoptions');

            expect(response.status).to.equal(500);
            expect(response.body.status).to.equal('error');

        } finally {
            adoptionModel.find = originalFind;
        }
    });

    // TEST 10
    it('POST responde 500 ante un error inesperado', async function () {

        const originalCreate = adoptionModel.create;

        try {
            adoptionModel.create = async () => {
                throw new Error('Error simulado');
            };

            const response = await request(app)
                .post(`/api/adoptions/${user._id}/${pet._id}`);

            expect(response.status).to.equal(500);
            expect(response.body.status).to.equal('error');

        } finally {
            adoptionModel.create = originalCreate;
        }
    });
});
