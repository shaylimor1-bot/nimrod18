import Employee from './EmployeeA'
import EmployeeA from './EmployeeA'
function EmployeeAB(){
    const EmployeeABC:Employee[]=[
        {id:1, name:'avi', department:'lepping'},
        {id:2, name:'david', department:'finishing'},
        {id:3, name:'itzik', department:'mazak'},
        {id:4, name:'yossi', department:'solnoids'},
        {id:5, name:'chaim', department:'plastic'},
        {id:6, name:'yehuda',department:'cnc'}
    ]
    let EmployeeList=EmployeeABC.map((List:Employee)=>
    (<EmployeeA key={List.id} name={List.name}
        department={List.department}/>
    ))
    return(
        <div>
            {EmployeeList}
        </div>
    )
}
export default EmployeeAB