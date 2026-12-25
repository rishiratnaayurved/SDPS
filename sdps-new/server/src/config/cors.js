import cors from 'cors';
import { config } from './env.js';

export const corsMiddleware = cors({
  origin: config.corsOrigin.split(',').map((origin) => origin.trim()),
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
});
