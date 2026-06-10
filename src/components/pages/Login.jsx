
import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"


function Login(props)
{



const [eusername,seteusername]=useState("")
const[epassword,setepassword]=useState("")
const[ruser,setruser]=useState(true)
const users=props.users
const navigate=useNavigate()

function handleUsername(event)
{
seteusername(event.target.value)
}

function handleUserpassword(event)
{
setepassword(event.target.value)
}

function handleLogin()
{
    let userfound=false
users.forEach(function(item)
{
 if(item.username==eusername && item.password==epassword)
 {
    console.log("login successfull")
userfound=true
navigate("/landing",{state:{user:eusername}})
 }


})

if(userfound==false)
{
    console.log("login failed")
    setruser(false)
}
}




    return(
<div className="bg-black p-10">
    <div className= "bg-white p-4">
        <h1>Hey hi,</h1>
        {ruser ? <h2>Please login here</h2> :<p className="text-blue-600">Please signup before you login</p> }
       
       <div className=" w-52 flex flex-col gap-2 p-2">
        <input type="text" placeholder="username"  className=" p-2 border border-black rounded-2xl" onChange={handleUsername}></input>
        <input type="password" placeholder="password" className=" p-2 border border-black rounded-2xl" onChange={handleUserpassword}></input>
        
<button className="bg-purple-300 w-20 p-2 border rounded-2xl" onClick={handleLogin}>Login</button>

</div>
<p>Don't have  an account ? <Link to={'/signup'}>Signup</Link></p>
    </div>
</div>)
}

export default Login