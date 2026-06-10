import AddToDoForm from "./AddToDoForm"
import ToDoList from "./ToDoList"
import { useState } from "react"
function TodoContainer()
{
 const [activityArr,setActivity]=useState([
        {
            id:"1",
            activity:"Get up at 6 am"
        },
        {
            id:"2",
            activity:"Go for a walk"
        },
        
    ])

return(
    <div>
        <div className="flex gap-10 flex-wrap">
            <AddToDoForm activityArr={activityArr} setActivity={setActivity}/>
                <ToDoList activityArr={activityArr} setActivity={setActivity}/>
 
    
    </div>
    </div>
)
}


export default TodoContainer