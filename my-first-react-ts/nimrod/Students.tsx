interface Students{
    id:number
    name:string
    grade:number
}
const StudentsListA:Students[]=[
    {id:1, name:'qqqq', grade:99},
    {id:2, name:'wwww', grade:98},
    {id:3, name:'rrrr', grade:97},
    {id:4, name:'tttt', grade:96},
    {id:5, name:'pppp', grade:95},
    {id:6, name:'yyyy', grade:92}
]
function StudentsList(){
    return(
        <ul>
            {StudentsListA.map((StudentsList:Students)=>
            (<li key={StudentsList.id}>
                {StudentsList.name} {StudentsList.grade}
            </li>))}
        </ul>
    )
}
export default StudentsList