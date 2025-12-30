import React, { useState } from 'react'
import Men from './Components/Men.jsx'
import Button from './Components/Button.jsx'

import Female from './Components/Female.jsx'
const App = () => {
 const users = [
  {
    name: "Aritra Sinha",
    gender: "Male",
    email: "aritra.sinha@example.com"
  },
  {
    name: "Riya Sharma",
    gender: "Female",
    email: "riya.sharma@example.com"
  },
  {
    name: "Ankit Verma",
    gender: "Male",
    email: "ankit.verma@example.com"
  },
  {
    name: "Sneha Das",
    gender: "Female",
    email: "sneha.das@example.com"
  },
  {
    name: "Rahul Gupta",
    gender: "Male",
    email: "rahul.gupta@example.com"
  }
]
    const [gender, setGender] = useState(null)
  function abc(){
      let a = Math.floor(Math.random()*users.length);
     setGender(users[a].gender);
  }
  return (
    <div className="min-h-screen flex flex-col bg-black">
      
      {gender==="Male"?<Men   />:gender === "Female" ?<Female />:null}

        <div onClick={abc}>
          
        <Button />
      </div>
    </div>
  )
}

export default App
