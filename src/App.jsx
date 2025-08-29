
import "./App.css"
import React from "react";
import { useState } from "react";

function App() {
    return (
        <div> <LightBulb/> </div>
    )
}

function LightBulb() {

    const [isOn , setIsOn] = useState(true)  ; // This is called as rolling up the state 

    function bulbToggle() {
        return setIsOn(c => !c) ;
             
    }


    return (
        <div>
            <Bulbdisplay isOn={isOn}/>
            <Bulbswitch onToggle={bulbToggle}/>
        </div>
    )
}


function Bulbdisplay({isOn}) {
    return (
        <div  style={{margin:10,padding:30 ,display:'flex' , justifyContent:'center' , border:'2px solid' , backgroundColor: isOn ? "yellow" : "black", borderRadius:12 ,color:isOn ? "black" :"white"}}>{isOn ?"💡Light on" : "Light Off"}</div>
    )
}




function Bulbswitch({onToggle}) {
    return (
           <div style={{display:'flex' , justifyContent:'center' , alignItems:'center' ,}}>
            <button style={{padding:5, cursor:'pointer'}} onClick={onToggle}>toggle</button>
            </div>
    )
}



export default App ;