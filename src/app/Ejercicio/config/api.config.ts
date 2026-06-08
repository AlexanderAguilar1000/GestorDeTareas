export const API_BASE_URL = 'http://127.0.0.1:8080';

export const AUTH_ENDPOINTS = {
  login: `${API_BASE_URL}/auth/login`,
  register: `${API_BASE_URL}/auth/register`,
};

export const TAREA_ENDPOINTS = {
  crear: `${API_BASE_URL}/tarea/creartarea`,
  lista: `${API_BASE_URL}/tarea/ListaTareas`,
  buscar: `${API_BASE_URL}/tarea/BuscarTarea`,
  modificar: `${API_BASE_URL}/tarea/ModificarTareas`,
  terminadas: `${API_BASE_URL}/tarea/BuscarTareasTerminadas`,
};

export const TOKEN_KEY = 'authToken';
