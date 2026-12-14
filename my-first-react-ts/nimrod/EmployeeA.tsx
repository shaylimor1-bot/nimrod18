interface Employee{
    id:number
    name:string
    department:string
}
export default Employee
function EmployeeA({id, name, department}:Employee){
    return(
        <div>
            <h3>name:{name}</h3>
            <h3>department:{department}</h3>
        </div>
    )
}
export default EmployeeA