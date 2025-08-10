import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

export const getTickets = () => API.get('/tickets').then(r => r.data);
export const createTicket = (data) => API.post('/tickets', data).then(r => r.data);
export const markTicketDone = (id) => API.put(`/tickets/${id}/done`).then(r => r.data);
export const updateTicket = (id, payload) => API.put(`/tickets/${id}`, payload).then(r => r.data);
