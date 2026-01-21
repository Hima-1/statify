import dotenv from 'dotenv';

dotenv.config();

import { app } from './app';
import { PORT } from './config/constants';

const server = app.listen(PORT, () => {
    console.warn(`Server running at http://localhost:${PORT}`);
});

// Graceful shutdown handling
process.on('SIGTERM', () => {
    console.warn('SIGTERM received, shutting down gracefully...');
    server.close(() => {
        console.warn('Process terminated');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.warn('SIGINT received, shutting down gracefully...');
    server.close(() => {
        console.warn('Process terminated');
        process.exit(0);
    });
});
