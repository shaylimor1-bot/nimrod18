import { useState } from "react";
type a='blue'|'green'|'purple'|'yellow'
 ColorSwitcherProps{
    id:number
    color:a
    colorName:string
}
function ColorSwitcherProps({a}:ColorSwitcherProps){
    const [list, setList]=useState<ColorSwitcherProps[]>([])
    const [color, setColor]=useState<a>('blue')
    const [colorName, setColorName]=useState<string>('blue')
    function addColor(){
        const newColor:ColorSwitcherProps={
            id:list.length+1,
            color:color,
            colorName:colorName
        }
        setList([...list, newColor])
    }
    let renderedList=list.map((listen)=>(
        <li key={listen.id}>
            {listen.colorName}
        </li>
    ))
    let renderedListB=list.map((gibson)=>(
        <div key={gibson.id}>
           {gibson.color}
        </div>
    ))
    return(
        <div>
            <div>
                {renderedListB}
            </div>
            <ul>
                {renderedList}
            </ul>
        </div>
    )
}
export default ColorSwitcherProps