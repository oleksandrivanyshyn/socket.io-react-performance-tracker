import './App.css';
import socket from './utilities/socketConnection';
import {useEffect, useState} from "react";
import Widget from "./perfDataComponents/Widget";

function App() {
  const [perfData,setPerfData] = useState({});
  useEffect(()=>{
    socket.on('perfData',(data)=>{

      const copyPerfData = {...perfData};
      copyPerfData[data.macA] = data;
      setPerfData(copyPerfData);
    });
  },[])
  return <Widget data={perfData['50:28:4a:65:5b:f3']}/>;

}

export default App;
