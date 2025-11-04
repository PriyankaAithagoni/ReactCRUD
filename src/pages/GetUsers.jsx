import React,{useState,useEffect} from 'react'
import axios from 'axios'
import {Link} from 'react-router-dom'

let GetUsers=()=>{
    let [users,setUsers]=useState([]);
    
    useEffect(()=>{
       axios.get("http://localhost:2000/users").then(res=>setUsers(res.data))
    })

    function deletes(id){
       console.log(id);
       axios.delete(`http://localhost:2000/users/${id}`).then(res=>console.log(res.data))
    }
    return(
        <>
        <h1 >Welcome to CRUD operations</h1>
        <Link to="/add"> <button>Add+</button></Link>
        <table border={1}>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>UserName</th>
                    <th>Email</th>
                    <th>Operations</th>
                </tr>
            </thead>
            <tbody>
                {users.map((res,ind)=>(
                    <tr key={res.id}>
                        <td>{ind+1}</td>
                        <td>{res.name}</td>
                        <td>{res.username}</td>
                        <td>{res.email}</td>
                        <td>
                            <Link to={`/edit/:${res.id}`}><button>Edit</button></Link>
                            <button onClick={()=>deletes(`${res.id}`)}>delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        </>

    )
}
export default GetUsers

//npm i json-server
// npx json-server --watch db.json --port 2000
// http://localhost:2000/users