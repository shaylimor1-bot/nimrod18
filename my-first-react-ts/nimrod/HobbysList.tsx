interface HobbysList{
    id:number
    hobby:string
}
const HobbysListA:HobbysList[]=[
    {id:1, hobby:'surfer'},
    {id:2, hobby:'painter'},
    {id:3, hobby:'raider'},
    {id:4, hobby:'handyMan'},
    {id:5, hobby:'baker'},
    {id:6, hobby:'haiker'}
]
function HobbysList(){
    return(
        <ul>
            {HobbysListA.map((HobbysList:HobbysList)=>
            (<li key={HobbysList.id}>
                {HobbysList.hobby} {HobbysList.id}
            </li>))}
        </ul>
    )
}
export default HobbysList