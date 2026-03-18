import { Navigate } from "react-router-dom";
import api from "./api";
import { useEffect } from "react";

export default function ProtectedRoute ({children}) {

const token = localStorage.getItem('token');
api.get('check-token', {
    headers : {
        Authorization : `Bearer ${token}`
    }
})

.then(()=>{
    
})
.catch(err=>{
    if (err.status === 401) localStorage.removeItem('token');
})

    if (token){
           return children
    }else{
        alert('you do not have a valid token')
        return <Navigate to={`/`} replace/>
    }


 
}