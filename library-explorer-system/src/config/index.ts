export const config = {
    database: {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 5432,
        username: process.env.DB_USER || 'user',
        password: process.env.DB_PASS || 'password',
        database: process.env.DB_NAME || 'library_explorer'
    },
    server: {
        port: process.env.PORT || 3000
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'your_jwt_secret',
        expiresIn: process.env.JWT_EXPIRES_IN || '1h'
    },
    logging: {
        level: process.env.LOG_LEVEL || 'info'
    }
};