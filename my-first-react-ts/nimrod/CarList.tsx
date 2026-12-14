import {CarList} from "./CarListA"
import CarListAB from "./CarListA"
function CarListABC(){
const CarListA:CarList[]=[
    {id:1, company:'hunda', year:1980},
    {id:2, company:'ford', year:1985},
    {id:3, company:'reno', year:2005},
    {id:4, company:'bmw', year:2008},
    {id:5, company:'mercedes', year:2015},
    {id:6, company:'ferari', year:2027}
]
let CarListABCD=CarListA.map((Car:CarList)=>(
    <CarListAB key={Car.id} company={Car.company}
    year={Car.year}/>
))
return(
    <div>
        {CarListABCD}
    </div>
)
}
export default CarListABC