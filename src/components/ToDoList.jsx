import { useState } from "react"

function ToDoList(props)
{
 const activityArr=props.activityArr
 const setActivity=props.setActivity
   

    function handleDelete(deleteid)
    {
    var temparr=activityArr.filter(function(item)
    {
if(item.id==deleteid)
{
    return false
}
else
{
    return true
}
    })

    setActivity(temparr)
    }


return(
    <div className="bg-purple-400 grow p-3">
        <h1 className="text-2xl ">Today's Activity</h1>
       { activityArr.length==0? <p>You havenot added anything yet</p>:"" }
       

       {activityArr.map(function(item,index)
       {
       return (
        <div className="flex justify-between">
       <p>{index+1}.{item.activity}</p>
    <button className="text-red-600" onClick={() => handleDelete(item.id)}>Delete</button>
    </div>
    
    )
       })}
    </div>
)
}

export default ToDoList