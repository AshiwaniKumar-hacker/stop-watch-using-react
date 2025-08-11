import { useState,useRef } from 'react'

function App() {
  const [time, setTime] = useState(0);
  const intervalRef=useRef(null);

  const handleStart =()=>{
   if(intervalRef.current!== null){
    return;
  }
  
    intervalRef.current=setInterval(()=>{
      setTime((prevTime)=>prevTime+1);
    },1000)
   
  }

  const handleStop =()=>{
    clearInterval(intervalRef.current);
    intervalRef.current=null;
  };

  const resetTimer = () => {
    handleStop();
    setTime(0);
  };


  return (
    <>
    <p>time:{time}</p>
  <button  onClick={handleStart}
  style={{backgroundColor:"red", color:"black", height:"50px", width:"100px", display:"flex",alignItems:"center"}}>Start</button>

  <button  onClick={handleStop} style={{backgroundColor:"red", color:"black", height:"50px", width:"100px", display:"flex",alignItems:"center"}}>Stop</button> 

  <button  onClick={resetTimer} style={{backgroundColor:"red", color:"black", height:"50px", width:"100px", display:"flex",alignItems:"center"}}>Reset</button>
    </>
  )
};

export default App;
