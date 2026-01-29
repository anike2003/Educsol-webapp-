import axios from 'axios';
import { addInterceptor } from '../utils/addInterceptor';


// Determine which URL to use based on environment variable
const USE_REMOTE = process.env.NEXT_PUBLIC_USE_REMOTE === 'true';
const LOCAL_URL = process.env.NEXT_PUBLIC_LOCAL_BASE_URL || 'http://localhost:8080';
const REMOTE_URL = process.env.NEXT_PUBLIC_REMOTE_BASE_URL || 'https://api.educesol.com';

const baseURL = (USE_REMOTE ? REMOTE_URL : LOCAL_URL).replace(/\/$/, '');

// Auth client for all auth operations
export const authClient = axios.create({
  baseURL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});
addInterceptor(authClient);