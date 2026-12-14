interface ColorList{
id:number
color:string
}
const ColorListA:ColorList[]=[
    {id:1, color:'blue'},
    {id:2, color:'green'},
    {id:3, color:'black'},
    {id:4, color:'yellow'},
    {id:5, color:'purple'}
]
function ColorList(){
   return(
    <ul>
        {ColorListA.map((ColorList:ColorList)=>(
            <li style={{color:ColorList.color}} 
            key={ColorList.id}>{ColorList.color}</li>
        ))}
    </ul>
   )
}
export default ColorList