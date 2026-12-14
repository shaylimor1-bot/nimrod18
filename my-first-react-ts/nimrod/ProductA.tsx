interface Product{
    id:number
    name:string
    price:number
}
export default Product
function ProductA({id, name, price}:Product){
    return(
        <div>
              <h3>name:{name}</h3>        
            <h3>price:{price}</h3>
        </div>
    )
}
export default ProductA