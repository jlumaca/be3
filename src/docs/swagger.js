
import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
    openapi: '3.0.3',

    info: {
        title: 'Backend III - API',
        version: '1.0.0',
        description: 'Documentación de la API REST del proyecto Backend III. Incluye el módulo de usuarios y sus operaciones.'
    },

    servers: [
        {
            url: 'http://localhost:8080',
            description: 'Servidor local'
        }
    ],

    tags: [
        {
            name: 'Users',
            description: 'Operaciones relacionadas con usuarios'
        }
    ],

    components: {
        schemas: {
            User: {
                type: 'object',
                properties: {
                    _id: {
                        type: 'string',
                        description: 'Identificador MongoDB',
                        example: '67154a89f115c09821f6a123'
                    },
                    first_name: {
                        type: 'string',
                        example: 'Juan'
                    },
                    last_name: {
                        type: 'string',
                        example: 'Perez'
                    },
                    email: {
                        type: 'string',
                        format: 'email',
                        example: 'juan@example.com'
                    },
                    role: {
                        type: 'string',
                        enum: ['user', 'admin'],
                        example: 'user'
                    },
                    pets: {
                        type: 'array',
                        items: {
                            type: 'string',
                            description: 'ObjectId de una mascota'
                        },
                        example: []
                    }
                }
            },

            ErrorResponse: {
                type: 'object',
                properties: {
                    status: {
                        type: 'string',
                        example: 'error'
                    },
                    message: {
                        type: 'string',
                        example: 'Error al consultar usuarios'
                    }
                }
            }
        }
    }
};

const options = {
    definition: swaggerDefinition,
    apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
