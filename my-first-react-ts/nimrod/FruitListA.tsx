import { useState } from "react"
interface fruits{
    id:number
    name:string
    color:string
}
const fruit:fruits[]=[
    {id:1, name:'apale', color:'green'},
    {id:2, name:'shazif', color:'purple'},
    {id:3, name:'orange', color:'orange'}
]
function FruitListA():React.JSX.Element{
  
      
     
    return(
    <ul>
      {fruit.map((fruits:fruits)=>(
        <li style={{color:fruits.color}} key={fruits.id}>
        {fruits.name}|{fruits.color}</li>
      ))}
    </ul>
    )
}
export default FruitListA
