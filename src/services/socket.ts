import { io, Socket } from 'socket.io-client';
import { getApiBaseUrl, tokenStore } from '../api/client';

let socket: Socket | null = null;

export async function connectSocket() {
  const token = await tokenStore.get();
  if (!token) return null;
  if (socket?.connected) return socket;
  socket = io(getApiBaseUrl(), {
    auth: { token },
    transports: ['websocket'],
  });
  return socket;
}

export function getSocket() {
  return socket;
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}
