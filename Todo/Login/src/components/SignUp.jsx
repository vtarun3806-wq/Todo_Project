import {useState} from 'react';
import axios from 'axios';
function SignUp()
{
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [result, setResult] = useState("");
    
    const good = () =>
    {
        axios.post(`http://localhost:8080/signup`,userName, password).then((res) => {setResult(res.data)});
    };

    return(
        <>
        <label for="Username">Username: </label><input type="text" id="userName" placeholder="Enter username" value={userName} onChange={(e) => setUserName(e.target.value)} /><br />
        <label for="Password">Password: </label><input type="password" id="Password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} /><br />
        <button onClick={good}>SignUp</button><br />
        </>
    )
}
export default SignUp;