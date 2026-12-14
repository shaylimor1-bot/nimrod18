interface CityName{
    id:number
    name:string
}
const CityNameA:CityName[]=[
    {id:1, name:'tel aviv'},
    {id:2, name:'afula'},
    {id:3, name:'beit shean'},
    {id:4, name:'tverya'},
    {id:5, name:'carmiel'}
]
function CityName(){
    return(
        <ul>
            {CityNameA.map((CityName:CityName)=>
            (<li key={CityName.id}>
                {CityName.name}
            </li>))}
        </ul>
    )
}
export default CityName