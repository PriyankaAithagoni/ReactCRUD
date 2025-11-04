import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';   

let Pixabay = () => {
  let [images, setImages] = useState([]);
  let [products, setProducts] = useState([]);
  let [changeProducts, setProductChange] = useState("");
  let [changeImages, setImagesChange] = useState("");

  let searchProducts = (e) => {
    setProductChange(e.target.value);
  };

  let searchImages = (e) => {
    setImagesChange(e.target.value);
  };

  useEffect(() => {
    axios
      .get(
        `https://pixabay.com/api/?key=52957936-ca28dc5dead67bcd7a31172f6&q=${changeImages}&image_type=photo&pretty=true`
      )
      .then((res) => setImages(res.data.hits))
      .catch((err) => console.log(err));

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, [changeImages]);

  return (
    <div className="container">
      <h1>Products API Fetching</h1>
      <input
        type="text"
        placeholder="Search products"
        onChange={searchProducts}
        className="search-input"
      />
      {products
        .filter((res) =>
          res.title.toLowerCase().includes(changeProducts.toLowerCase())
        )
        .map((res) => (
          <p key={res.id}>{res.title}</p>
        ))}

      <hr />

      <h1>Images API Fetching</h1>
      <input
        type="text"
        placeholder="Search Images"
        onChange={searchImages}
        className="search-input"
      />

      <div className="image-grid">
        {images.map((res) => (
          <img
            src={res.webformatURL}
            key={res.id}
            alt={res.tags}
            className="image-item"
          />
        ))}
      </div>
    </div>
  );
};

export default Pixabay;



// import {useState,useEffect} from 'react'
// import axios from 'axios'
// let Pixabay=()=>{
//     let [images,setImages]=useState([]);
//     let[products,setProducts]=useState([]);
//     let[changeProducts,setProductChange]=useState("");
//     let[changeImages,setImagesChange]=useState("");

//     let searchProducts=(e)=>{
//         setProductChange(e.target.value); 
//     }

//     let searchImages=(e)=>{
//         setImagesChange(e.target.value);
//     }

//     useEffect(()=>{
//      axios.get(`https://pixabay.com/api/?key=52957936-ca28dc5dead67bcd7a31172f6&q=${changeImages}&image_type=photo&pretty=true`)
//      .then(res=>setImages(res.data.hits))
//      .catch(err=>console.log(err));

//      fetch("https://fakestoreapi.com/products")
//      .then(res=>res.json())
//      .then(data=>setProducts(data))
//      .catch(err=>console.log(err));

//     },[changeImages])
   
//      console.log(images);
//     return(
       
//         <div>
//         <h1>Products api fetching</h1>
//         <input type="text" placeholder="Search products" onChange={searchProducts}/>
//         {products.filter(res=>res.title.toLowerCase().includes(changeProducts.toLowerCase())).map(res=><p key={res.id}>{res.title} </p>) }
//         <hr />
//          <h1>Images api fetching</h1>
//         <input type="text" placeholder="Search Images" onChange={searchImages}/>
//         {images.map(res=><img src={res.webformatURL} key={res.id} style={{width:"200px"}} />)}
//         </div>
//     )
// }
// export default Pixabay