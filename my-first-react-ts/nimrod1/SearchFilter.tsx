import { useState } from "react";
interface Item{
    id:number
    name:string
    age:number
    height:number
    home:string
}
function Item():React.JSX.Element{
    const [list, setList]=useState<Item[]>([])
    const [name, setName]=useState<string>("")
    const [age, setAge]=useState<number>(0)
    const [height, setHeight]=useState<number>(0)
    const [home, setHome]=useState<string>("")
     
    function addItem(){
        
        const newItem:Item={
            id:list.length+1,
            name:name,
            age:age,
            height:height,
            home:home
        }
        setList([...list, newItem])
        setName('')
        setAge(0)
        setHeight(0)
        setHome('')
    }
    let renderedList=list.map((listen)=>(
        <li key={listen.id}>
            {listen.name} {listen.age} {listen.height} {listen.home}
        </li>
    ))
    return(
        <div>
            <div>
                <input value={name} onChange=
                {(e:React.ChangeEvent<HTMLInputElement>)=>
                    setName(e.target.value)}/>
                    <input value={age} onChange=
                    {(e:React.ChangeEvent<HTMLInputElement>)=>
                        setAge(e.target.value)}/>
                        <input value={height} onChange=
                        {(e:React.ChangeEvent<HTMLInputElement>)=>
                        setHeight(e.target.value)}/>
                        <input value={home} onChange=
                        {(e:React.ChangeEvent<HTMLInputElement>)=>
                            setHome(e.target.value)}/>
                        <button onClick={addItem}>press</button>        
            </div>
            <ol>
                {renderedList}
            </ol>
        </div>
    )
    }
export default Item
