import { useState } from "react";
interface FeedbackFormData{
    name:string
    rating:number
    text:string
}
function FeedbackFormData():React.JSX.Element{
    const [form, setForm]=useState<FeedbackFormData>({    
    name:'', rating:0, text:''})
    
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>):void=>
    {setForm({...form,[e.target.name]:e.target.value})
    
    }
    console.log(form.name, form.rating, form.text)
    return(
    
        <>
        <form>
            <input name="name" value={form.name} onChange=
            {handleChange}/>
           <select 
            value={form.rating} 
            onChange={(e:React.ChangeEvent<HTMLSelectElement>)=>
                setForm(e.target.value)}>
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                    <option value={4}>4</option>
                    <option value={5}>5</option>
            </select>
            <textarea value={form.text} 
            onChange={(e:
            React.ChangeEvent<HTMLTextAreaElement>)=>
            setForm(e.target.value)}/>
            <p>{form.name} {form.rating} {form.text}</p>
            <button onClick={FeedbackFormData}>press</button>
            
        </form>
        
        
        </>
    )
}
export default FeedbackFormData