import express from 'express';
import cors from 'cors';
import fileUpload from 'express-fileupload';
// import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());
app.use(fileUpload());

// app.use('/api/auth', (await import('./routes/auth.js')).default);
// app.use('/api/users', (await import('./routes/users.js')).default);
// app.use('/api/courses', (await import('./routes/courses.js')).default);
// app.use('/api/enrollments', (await import('./routes/enrollments.js')).default);
// app.use('/api/admin', (await import('./routes/admin.js')).default);

// app.use(errorHandler);

export { app };