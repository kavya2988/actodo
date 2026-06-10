import { useLocation } from "react-router-dom"
import Card from "../Card"
import TodoContainer from "../TodoContainer"
import Header from "../Header"
import { BrowserRouter } from "react-router-dom"

function Landing()
{
    const data=useLocation()
    return(
    <div className="bg-black p-16">
      <div className="bg-white p-10">
     
       <Header name={data.state?.user}/>

     
      <div className='flex justify-between gap-7 m-7 flex-wrap '>

  
  <Card bgColor={"bg-blue-500"} title={"23"} subtitle={"chennai"}/>
  <Card bgColor={"bg-red-500"}  title={"December"} subtitle={"11.11.11"}/>
  <Card bgColor={"bg-green-500"}  title={"Built using"} subtitle={"React"} />
  

  </div>


   

<TodoContainer />
  
    

      </div>

    </div>
    )


}


export default Landing