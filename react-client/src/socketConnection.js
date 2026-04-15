import io from 'socket.io-client';
const socket = io('http://localhost:3000');
socket.on('welcome', (data) => console.log('Welcome!'));