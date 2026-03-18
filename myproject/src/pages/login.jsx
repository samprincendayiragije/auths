import "lucide-react"
import { KeyRound, Mail, Shield, User } from "lucide-react"
import { useEffect } from "react";
import { useState } from "react";
import api from '../api'
export default function Login() {
  let [text, settext] = useState(false);
  const [userdata, setdata] = useState({ name: '', email: '', password: '' });
  let [message, setmessage] = useState('');
  const handleChanges = (e) => {
    const { name, value } = e.target;
    setdata({ ...userdata, [name]: value })
  }

  function handlesubmit(e) {
    e.preventDefault()
    api.post('/login', userdata)
      .then(response => {
        console.log(response.data)
        const Message = response.data.message
        if (Message === 'successfully logged in') {
          settext(true)
          setmessage(response.data.message)
          const token = response.data.token;
          localStorage.setItem("token", token)
          location.assign('http://localhost:5173/dashboard')
        } else if (Message !== 'login successfull') {
          settext(true)
          setmessage(response.data.message);
        }
      })
    // .catch(() => {
    //   settext(true);
    //   setmessage('internal server error')
    // })
  }

  useEffect(() => {
    setTimeout(() => {
      settext(true);
    }, 500);

  }, [])
  return (
    <section className="h-screen bg-slate-950 flex items-center justify-center">

      <form
        onSubmit={handlesubmit}
        className="sm:w-110 w-80 flex flex-col sm:text-md text-sm m-auto overflow-scroll scrollbar py-10 border-y-4 items-center mobile border-blue-500 text-white rounded-2xl">

        <h1 className={`text-center text-3xl ${text ? 'text-white' : 'text-transparent'} duration-800 font-bold flex flex-col items-center gap-2 italic`}><Shield className={`w-8 h-8 ${text && 'text-blue-600'}`} /> LOGIN</h1>

        {message === 'successfully logged in' &&

          <p className={`absolute mt-25 w-60 text-center py-2 rounded bg-green-500/20 animate-text text-green-500`}>✔&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{message}</p>

        }
        {message !== 'successfully logged in' &&

          <p className={`absolute mt-25 w-60 text-center py-2 ${message === '' ? 'hidden' : ''} rounded bg-red-500/20 text-red-500 animate-text`}>❌&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{message}</p>

        }

        <div
          className="sm:mt-20 mt-10 sm:pl-5 pl-2 pr-2 w-full h-15 bg-white/10 flex items-center">
          <User />
          <input
            type="text"
            placeholder="Names"
            name="name"
            onChange={handleChanges}
            value={userdata.name}
            className="w-full px-2 rounded-md font-semibold py-2 placeholder:text-blue-200/70 mx-2" />
        </div>

        <div
          className="sm:mt-5 mt-3 sm:pl-5 pl-2 pr-2 w-full h-15 bg-white/10 flex items-center">
          <Mail />
          <input
            type="text"
            placeholder="Email"
            value={userdata.email}
            name="email"
            onChange={handleChanges}
            className="w-full px-2 rounded-md font-semibold py-2 placeholder:text-blue-200/70 mx-2" />
        </div>

        <div
          className="sm:mt-5 mt-3 sm:pl-5 pl-2 pr-2 w-full h-15 bg-white/10 flex items-center">
          <KeyRound />
          <input
            type="text"
            name="password"
            value={userdata.password}
            onChange={handleChanges}
            placeholder="password"
            className="w-full px-2 rounded-md font-semibold py-2 placeholder:text-blue-200/70 mx-2" />
        </div>


        <div className="flex mt-3 justify-between items-center sm:px-1 w-full">
        <span className="sm:text-sm text-xs pl-2 text-white/80">
          <span>don't have account?</span>
          <span
            onClick={ ()=>{
              location.assign('http://localhost:5173/register')
            }}
            className=" sm:text-md text-blue-500 font-semibold cursor-pointer">Register here</span>
        </span>

        <a href="#" className="text-blue-500 text-xs">forgot password</a>
        </div>


        <button className="mt-15 hover:border w-50 h-10 m-auto rounded-4xl text-2xl duration-200 font-bold hover:bg-transparent bg-blue-600"> login</button>
      </form>

    </section>
  )
}