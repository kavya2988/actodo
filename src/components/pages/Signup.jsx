
import { Link } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
function Signup(props)

{


    const users=props.users
    const setUsers=props.setUsers
    const [eusername,seteusername]=useState("")
    const[epassword,setepassword]=useState("")
    const navigate=useNavigate()


    function handleUsername(event)
{
seteusername(event.target.value)
}

function handleUserpassword(event)
{
setepassword(event.target.value)
}


function handleSign()
{
setUsers([...users,{username:eusername,password:epassword}])
navigate("/login")
}



    return(
<div className="bg-black p-10">
    <div className= "bg-white p-4">
        <h1>Hey hi,</h1>
        <h2>You can signup here</h2>
       <div className=" w-52 flex flex-col gap-2 p-2">
        <input type="text" placeholder="username"  onChange={handleUsername} className=" p-2 border border-black rounded-2xl"></input>
        <input type="password" placeholder="password" onChange={handleUserpassword} className=" p-2 border border-black rounded-2xl"></input>
        <input type="password" placeholder="confirm password"  className="p-2  border border-black rounded-2xl"></input>
<button className="bg-purple-300 w-20 p-2 border rounded-2xl" onClick={handleSign}>Sign Up</button>

</div>
<p>Already have  an account ? <Link to={'/login'}>Login</Link></p>
    </div>
</div>)
}

export default Signup