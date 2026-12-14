import { useState } from "react"
interface RegistrationData{
id:number    
userName:string
email:string
pasword:number
}
//interface FormErrors{
  //  id:number
    //message:string
//}
function RegistrationData():React.JSX.Element{
    const [list, setList]=useState<RegistrationData[]>([])
    //const [listB, setListB]=useState<FormErrors[]>([])
    const [userName, setUserName]=useState<string>("")
    const [email, setEmail]=useState<string>("")
    const [pasword, setPasword]=useState<number>(0)
    //const [message, setMessage]=useState<string>("")
function addRow(){
    const newRow:RegistrationData={
        id:list.length+1,
        userName:userName,
        email:email,
        pasword:pasword
    }
    setList([...list, newRow])
    setUserName("")
    setEmail("")
    setPasword(0)
}
//function mistake(){
//const newMistake:FormErrors={
  //  id:listB.length+1,
    //message:message
//}
//setListB([...listB, newMistake])
//setMessage("")
//}
let renderedList=list.map((listen)=>(
    
 <li key={listen.id}>
    {listen.userName} {listen.email} {listen.pasword}
 </li>   
))
let renderedListB=list.map((gibson)=>{
  if(!gibson.email.includes('@')){  
 alert('invalid email') 
}
if(gibson.email.includes('@')){ 
alert('valid email')
}
})
let renderedListC=list.map((smith)=>{
    if(smith.pasword.length<8){
        alert('too short')
    }
     if(smith.pasword.length>=8){ 
     alert('correct')
}})
//const mistakeB=():boolean=>{
//const newErrors:RegistrationData={}
//if(!email.includes('@')){
  //  newErrors.email='Invalid email'
//}
//if(pasword.length<8){
   // newErrors.pasword='too short'
//}

//}
return(
   <div>
    <div>
        <input value={userName} placeholder="enter user name"
        onChange=
        {(e:React.ChangeEvent<HTMLInputElement>)=>
            setUserName(e.target.value)}/>
        <input value={email} placeholder="enter email"
        onChange=
        {(e:React.ChangeEvent<HTMLInputElement>)=>
            setEmail(e.target.value)}/>
        <input value={pasword} placeholder="enter pasword"
        onChange=
        {(e:React.ChangeEvent<HTMLInputElement>)=>
            setPasword(e.target.value)}/>
        <button onClick={addRow}>press</button>
    </div>
    <ul>
        {renderedList} 
    </ul>
    
        
    
   </div> 
)
}
export default RegistrationData