import {useParams} from 'react-router-dom'
import {useState,useEffect} from 'react'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
let UpdateUsers=()=>{
    let {id}=useParams();
    let [values,setValues]=useState({name:"",username:"",email:""})

    let change=(e)=>{
        setValues({...values,[e.target.name]:e.target.value})
        
        
    }

    useEffect(()=>{
        axios.get(`http://localhost:2000/users/${id}`)
        .then(res=>setValues(res.data))
    },[])

    let navigate=useNavigate();
    let updateUser=(e)=>{
    e.preventDefault()
    axios.put("http://localhost:2000/users/${id}",values)
    .then(()=>navigate("/"))
    }
    return (
       <>
        <h1>Welcome to Edit page</h1>
        <form action="">
        <input type="text" placeholder="Enter your name" name="name" value={values.name} onChange={change}/>
        <input type="text" placeholder="Enter your username" name="username" value={values.username} onChange={change}/>
        <input type="text" placeholder="Enter your email" name="email" value={values.email} onChange={change}/>
        <button onClick={updateUser}>Submit</button>
        </form>
       </>
    )
}
export default UpdateUsers