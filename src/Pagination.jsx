import data from './data'
import {useState,useEffect} from 'react'
import axios from 'axios'
let Pagination=()=>{
     let [post,setPosts]=useState([]);
    let recordsPerPage=10;
    let totalPages=Math.ceil(post.length/recordsPerPage);
    let [currentPage,setCurrentPage]=useState(1);
   
    
    function getRecords(){
        let firstIndex=(currentPage-1)*10;
        let lastIndex=firstIndex+recordsPerPage;
        return data.slice(firstIndex,lastIndex);
    }

    let prevPage=()=>{
        if(currentPage>1){
            setCurrentPage(prev=>prev-1);
        }
    }
    let nextPage=()=>{
        if(currentPage<totalPages){
            setCurrentPage((next)=>next+1);
        }
    }

    useEffect(()=>{
       axios.get("https://jsonplaceholder.typicode.com/posts")
       .then(res=>setPosts(res.data));
    },[])
    
    console.log(data);
    console.log(post);
    return (
       <>
        <h1>Welcome to pagination</h1>
        {post.map(res=><p key={res.id}>{res.title}</p>)}
        <button onClick={prevPage} disabled={currentPage===1}>Prev</button>
        {currentPage} of {totalPages}
        <button onClick={nextPage} disabled={currentPage===totalPages}>Next</button>
       </>
    )
}
export default Pagination