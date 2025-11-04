import axios from 'axios'
import {useState} from 'react'
import { useNavigate } from 'react-router-dom';

export let AddUsers=()=>{
    let [values,setValues]=useState({name:"",username:"",email:""});
    let change=(e)=>{
       setValues({...values,[e.target.name]:e.target.value}) 
    }

   let navigate=useNavigate();

    let sendUsers=(e)=>{
        e.preventDefault();
        axios.post("http://localhost:2000/users",values)
        .then(()=>navigate("/"))  
    }
    return (
        <>
        <h1>Welcome to AddUsers page</h1>
        <form action="">
        <input type="text" placeholder="Enter your name" name="name" onChange={change}/>
        <input type="text" placeholder="Enter your username" name="username" onChange={change}/>
        <input type="text" placeholder="Enter your email" name="email" onChange={change}/>
        <button onClick={sendUsers}>Submit</button>
        </form>
        </>
    )
}