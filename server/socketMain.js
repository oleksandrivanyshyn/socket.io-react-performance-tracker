//Where socket.io listeners and (most) emitters

const socketMain = (io,pid)=>{
    io.on("connection", (socket) => {
        const auth = socket.handshake.auth;
        if(!auth || auth.token !== '213sgdvgfisisjsijs'){
            socket.disconnect();
            console.log("Someone tried to connect without a token!");
            return;
        }
        if(auth.token === '213sgdvgfisisjsijs'){
            socket.join('nodeClient');
        }
        if(auth.token === '213sgdvgfisisjsi'){
            socket.join('reactClient');
        }
        console.log(`Someone connected on worker ${process.pid }`);
        socket.emit('welcome',"Welcome to our cluster driven socket.io server!");

        socket.on('perfData',(data)=>{
            console.log("Tick...",pid,data.macA);

        })

        socket.on('testConnection',(data)=>{
            console.log(data);
        })
        socket.on('welcomeButton',(data)=>{
            console.log(data);
        })


    });
}

module.exports = socketMain;