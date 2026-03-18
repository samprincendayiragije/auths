import { useEffect } from "react"

export default function Dashboard () {
    useEffect(()=>{
        const message = localStorage.getItem('registered message')
        alert(message)
    })
    return(
        <section className="h-screen bg-slate-950"></section>
    )
}