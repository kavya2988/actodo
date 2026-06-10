
import { useState } from "react"
function AddToDoForm(props)
{
    const activityArr=props.activityArr
 const setActivity=props.setActivity

 const [newActivity,setnewActivity]=useState(" ")

 function handleChange(event)
 {
    setnewActivity(event.target.value)
    
 }


 function handleButton()
 {

setActivity([ ...activityArr,{id: activityArr.length + 1,activity: newActivity }])
setnewActivity("")
 }
   
    return(
        <div className="flex flex-col gap-3">
        <h1 className="text-2xl">Manage Activities</h1>
        <div>
        <input type="text" value={newActivity} onChange={handleChange} className="border border-black" placeholder="Next Activity?"></input>
        <button onClick={handleButton} className="border border-black text-white bg-black">Add</button>
        </div>
    </div>
    )

}
export default AddToDoForm