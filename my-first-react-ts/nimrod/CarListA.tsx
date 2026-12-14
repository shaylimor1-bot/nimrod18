 export interface CarList{
    id:number
    company:string
    year:number
}

function CarListAB({id, company, year}:CarList){
return(
    <div>
        <h3>company:{company}</h3>
        <h3>year:{year}</h3>
    </div>
)
}
export default  CarListAB 