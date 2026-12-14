interface ProgrameList{
    id:number
    programeLang:string
}
const ProgrameListA:ProgrameList[]=[
    {id:1, programeLang:'c++'},
    {id:2, programeLang:'c'},
    {id:3, programeLang:'java'},
    {id:4, programeLang:'css'},
    {id:5, programeLang:'node'},
    {id:6, programeLang:'paiton'}
]
function ProgrameList(){
    return(
        <>
        <h1>programe list</h1>
        <ul>
            {ProgrameListA.map((ProgrameList:ProgrameList)=>
            (<li key={ProgrameList.id}>
                {ProgrameList.programeLang}
            </li>))}
        </ul>
        </>
    )
}
export default ProgrameList