import React from 'react';
import {useState} from "react";
import Login from './components/Login';
import SignUp from './components/SignUp';
function App() {
  const[nice,setNice] = useState("");
  return (
    <>
      <h1>Welcome to the Login Page</h1>
      <button onClick = {() => {setNice("signup")}}>SignUp</button>
      <button onClick = {() => {setNice("login")}}>Login</button>
      {nice === "signup" ? <SignUp/> : nice === "login" ? <Login/> : null}
      
    </>
  );
}

export default App;