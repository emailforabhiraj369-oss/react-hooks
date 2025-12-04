
import { useState } from 'react'
import './App.css'

function App(){

const[text,setText]=useState("hello")
const[value,setValue]=useState(true);


function handletoggle(){
  if(!value){
    setValue(true)
    setText("hello")
   console.log("true"); 
  }

  else if(value) {
    
    setValue(false)
    setText("")
    console.log("false")
}}


  return (

    <>
    <h1>{text}</h1>
    <button onClick={handletoggle}>toggle</button>
    </>
  )
}

export default App
