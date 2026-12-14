interface ProfessionList{
    id:number
    profession:string
}
const ProfessionListA:ProfessionList[]=[
    {id:1, profession:'carpenter'},
    {id:2, profession:'painter'},
    {id:3, profession:'engeneer'},
    {id:4, profession:'pilot'},
    {id:5, profession:'mechiner'},
    {id:6, profession:'cooker'}
]
function ProfessionList(){
    return(
        <ol>
            {ProfessionListA.map((ProfessionList:ProfessionList)=>
            (<li key={ProfessionList.id}>
                {ProfessionList.profession}
            </li>))}
        </ol>
    )
}
export default ProfessionList