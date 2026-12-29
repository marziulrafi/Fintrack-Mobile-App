export const LAPTOP_IP = 'localhost';

export const API_PORT = 3000;

const DEPLOYED_API_URL = process.env.EXPO_PUBLIC_API_URL;

export const API_BASE_URL = DEPLOYED_API_URL || `http://${LAPTOP_IP}:${API_PORT}/api`;

export const REQUEST_TIMEOUT_MS = DEPLOYED_API_URL ? 70_000 : 10_000;
