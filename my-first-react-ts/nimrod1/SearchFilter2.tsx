import { useState, type ChangeEvent, type JSX } from "react";

interface Item {
    id:number
    name:string
    age:number
}
interface ItemBProps{
    items:Item[]
}

function Abc({items}:ItemBProps):React.JSX.Element{
    const [input, setInput]=useState<string>('')
    const [inputB, setInputB]=useState<number>(0)
    
    const filtered:Item[]=items.filter((item:Item)=>
    item.age>15)
    

       return(
        
        <div>
        <div>
          <input placeholder="enter name" value={input}
          onChange={(e:ChangeEvent<HTMLInputElement>)=>
            setInput(e.target.value)}/>
          <input placeholder="enter age" value={inputB}
          onChange={(e:ChangeEvent<HTMLInputElement>)=>
            setInputB(e.target.value)}/>
            <button onClick={Abc}>press</button>
        </div>
        <ol>
            {filtered.map((item:Item)=>
            <li key={item.id}>{item.name} {item.age}</li>
            )} 
                        
        </ol>
        </div>
        
    )

}
export default Abc