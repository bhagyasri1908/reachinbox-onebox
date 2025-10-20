import express from 'express';
import dotenv from 'dotenv';
import { startIMAPConnection } from './imap/imapClient';

dotenv.config();
const app = express();
app.listen(3000, () => console.log('Server running on port 3000'));
startIMAPConnection();
