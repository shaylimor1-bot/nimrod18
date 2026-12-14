import Product from "./ProductA";
import ProductA from "./ProductA";
function ProductAB(){
    const ProductABC:Product[]=[
        {id:1, name:'zzzz',price:111},
        {id:2, name:'xxxx',price:222},
        {id:3, name:'vvvv',price:333},
        {id:4, name:'qqqq',price:444},
        {id:5, name:'wwww',price:555},
        {id:6, name:'ssss',price:666}
    ]
    let ProdactList=ProductABC.map((List:Product)=>
    (<ProductA key={List.id} name={List.name}
        price={List.price}/>
    ))
    return(
        <div>
            {ProdactList}
        </div>
    )
}
export default ProductAB