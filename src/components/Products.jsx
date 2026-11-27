
let data = [
    {id:1, name:"Mouse",price:100},
    {id:2, name:"Wireless Charger",price:200},
    {id:3, name:"Phone",price:22400},
    {id:4, name:"Casing",price:500},

]
export function Products() {
    let productList = data.map(product=><div>
        <h2>{product.name}</h2>
        <p>{product.price}Ksh</p>
    </div>)
 return(<div className="container">
     <div className="row">
         {productList}
     </div>

 </div>)
}