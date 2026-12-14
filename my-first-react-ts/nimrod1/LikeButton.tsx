import { useState } from "react";
interface LikeButton{
id:number
icon:string
counter:number
}
function LikeButton():React.JSX.Element{
    const [list, setList]=useState<LikeButton[]>([])
    const [icon, setIcon]=useState<string>('')
    const [counter, setCounter]=useState<number>(0)
    function addLike(){
        const newLike:LikeButton={
            id:list.length+1,
            icon:icon+'😊',
            counter:counter+1
        }
        setList([...list, newLike])
    }
    let renderedList=list.map((listen)=>(
     <li key={listen.id}>
        {listen.icon} {listen.counter}
     </li>   
    ))
    return(
        <div>
        <div>
            <button onClick={addLike}>push</button>
        </div>
        <ul>
            {renderedList}
        </ul>
        </div>
    )
}
export default LikeButton