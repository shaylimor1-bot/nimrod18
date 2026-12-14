function FruitList(){
const fruits:string[]=['orange' ,'banana' ,'apale' ,'shazif']
let myFruits=fruits.map((fruits:string,index:number)=>(
<li key={index}>{fruits}</li>))
return(
    <ul>
        {myFruits}
    </ul>
)
}
export default FruitList
