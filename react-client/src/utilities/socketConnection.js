import io from 'socket.io-client'
const options = {
    auth: {token:'213sgdvgfisisjsi'}
}
const socket = io('http://localhost:3000',options);
socket.on('connect',(data)=>{
    console.log(data);
})
export default socket;