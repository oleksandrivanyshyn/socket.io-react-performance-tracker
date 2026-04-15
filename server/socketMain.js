//Where socket.io listeners and (most) emitters

const socketMain = (io,pid)=>{
    io.on("connection", (socket) => {
        let machineMacA;
        const auth = socket.handshake.auth;
        if(!auth){
            socket.disconnect();
            console.log("Someone tried to connect without a token!");
            return;
        }
        if(auth.token === '213sgdvgfisisjsijs'){
            socket.join('nodeClient');
        }
        else if(auth.token === '213sgdvgfisisjsi'){
            socket.join('reactClient');
        }
        else{
            socket.disconnect();
            console.log("Someone tried to connect with an invalid token!");
            return;
        }
        console.log(`Someone connected on worker ${process.pid }`);
        socket.emit('welcome',"Welcome to our cluster driven socket.io server!");

        socket.on('perfData',(data)=>{
            console.log("Tick...",pid,data.macA);
            if(!machineMacA){
                machineMacA = data.macA
                io.to('reactClient').emit('connectedOrNot',{machineMacA,isAlive:true})
            }
            io.to('reactClient').emit('perfData',data)
        })

        socket.on('testConnection',(data)=>{
            console.log(data);
        })
        socket.on('welcomeButton',(data)=>{
            console.log(data);
        })

        socket.on('disconnect',(reason)=>{
            io.to('reactClient').emit('connectedOrNot',{machineMacA,isAlive:false})
        })
    });
}

module.exports = socketMain;