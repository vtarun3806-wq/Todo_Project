import { useState } from "react";
import axios from "axios";
const Login = () => {


    const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState("");
  const nice = () =>
  {
      axios.post(`http://localhost:8080/authenticate`,userName, password).then((res) => {setResult(res.data)});
  };

  return (
    <>
        <label for = "Username">Username: </label>
        <input type = "text" id = "userName" placeholder = "Enter username" value = {userName} onChange = {(e) => setUserName(e.target.value)}/><br/>
        <label for = "Password">Password: </label>
        <input type = "password"  id = "Password" placeholder = "Enter Password" value = {password} onChange = {(e) => setPassword(e.target.value)}/><br/>
        <button onClick = {nice}>Login</button><br/>
        <p>{result}</p>
    </>
  )
}
export default Login;