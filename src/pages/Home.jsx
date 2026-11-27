import {Products} from "../components/Products.jsx";
import {DollarConverter} from "../components/DollarConverter.jsx";
import {useEffect, useState} from "react";

export default function Home(){
    const [products,setProducts] = useState([]);

    async function fetchProducts(){
        const response = await fetch("https://dummyjson.com/products");
        if(response.ok){
            console.log(response);
        }
        //read about js promises
        const data = await response.json();
        console.log(data);
        setProducts(data.products);
    }
    useEffect(() => {
        fetchProducts()
    },[])
    let productList = products.map((product)=><div>
        <img src={product.thumbnail} alt=""/>
        <h2>{product.title}</h2>
        <p>${product.price}</p>
    </div>)
    return (
        <div>
            <h1>Home</h1>
            <div className="container">
                {productList}
            </div>
            {/*<Products />*/}
            <DollarConverter/>
        </div>
    )
}