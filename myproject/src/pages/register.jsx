import { House, KeyRound, Mail, Shield, User } from "lucide-react";
import { useState } from "react";
import api from "../api";
import { useEffect } from "react";

export default function Register () {

    const [userdata, setdata]=useState({names : '', email : '',address : '' ,password : ''})
    const [register, setregister]= useState(false)

    function handleChanges (e){
        const {name, value}= e.target;
        setdata({...userdata, [name]: value})
    }


    useEffect(()=>{
    api.get('verify-admin')
    .then(response=>{
        console.log(response.data.message)
        if (response.data.message === 'no admin'){
            setregister(true)
        } 
    })

    }, [])
    // .catch(err=>{
        
    //     if (err.status === 500){
    //         setregister(true)
    //     }
    // })

    function handlesubmit (e) {
        e.preventDefault()
        api.post('/register-admin', userdata)
        .then(response=>{
            if (response.data.message === 'registered'){
            localStorage.setItem('registered message' , response.data.message)
            localStorage.setItem('token', response.data.token)
            location.assign('http://localhost:5173/dashboard')
            }
            
        })
        .catch((err)=>{
            if (err) {
                console.log(err.message)
            }
        })
    }

    return(
        <section className="h-screen text-center bg-slate-950 flex">
          {register ? ( <form onSubmit={handlesubmit} className="border-y-3 sm:text-md text-sm border-blue-500 sm:w-120 w-85 rounded-2xl sm:h-150 m-auto form-animate text-white flex flex-col gap-5 py-5">
                <div className="flex items-center justify-center flex-col sm:my-5 my-3">
                    <Shield className="w-8 h-8 text-blue-500"/>
            <h2 className="text-3xl font-medium italic">Register as admin</h2>

                </div>
            <div className="grid mt-2 grid-cols-1 gap-4">
            <div className="flex items-center bg-white/10 h-15 pl-2">
                <User />
                <input 
                name="names"
                type="text"
                value={userdata.names}
                onChange={handleChanges}
                className="w-full py-2 mx-2 placeholder:text-blue-300/70 pl-2 font-semibold" placeholder="full names"/>
            </div>

             <div className="flex items-center bg-white/10 h-15 pl-2 my-auto">
                <Mail />
                <input 
                name="email"
                type="text"
                value={userdata.email}
                onChange={handleChanges}
                className="w-full py-2 mx-2 placeholder:text-blue-300/70 pl-2 font-semibold" placeholder="email"/>
            </div>

             <div className="flex items-center bg-white/10 h-15 pl-2 my-auto">
                <House />
                <input 
                name="address"
                type="text"
                value={userdata.address}
                onChange={handleChanges}
                className="w-full py-2 mx-2 placeholder:text-blue-300/70 pl-2 font-semibold" placeholder="address"/>
            </div>

             <div className="flex items-center bg-white/10 h-15 pl-2  my-auto">
                <KeyRound />
                <input 
                name="password"
                type="password"
                value={userdata.password}
                onChange={handleChanges}
                className="w-full py-2 mx-2 placeholder:text-blue-300/70 pl-2 font-semibold" placeholder="password"/>
            </div>

            <span className="text-start pl-2 text-sm text-white/70">
                <span>already have an account?</span>
                <span 
                onClick={()=>{
                    location.assign('http://localhost:5173')
                }}
                className="text-blue-500 pl-2 font-medium cursor-pointer">Login</span>
            </span>

            <button className="w-50 rounded-full h-10 mt-5 pb-1 hover:bg-transparent duration-300 hover:border font-medium text-2xl mx-auto bg-blue-500">register</button>

            </div>
            </form>)
        :
        
        (
       
        <span className="text-white m-auto text-xl ">
            <span className="absolute sm:text-4xl font-semibold italic top-10 animate-pulse sm:left-10 left-27">register admin</span>
            admin already exists
        <span className="ml-2 text-blue-500 font-medium"><a href="http://localhost:5173">login</a></span>
        </span>
     
        )
        }  

            
            
        </section>
    )
}