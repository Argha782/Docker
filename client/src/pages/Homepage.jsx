import React from 'react'
import { useNavigate } from 'react-router-dom'

function Homepage() {
    const navigate = useNavigate();
    return (
        <div className='flex justify-center min-h-screen items-center flex-col gap-5'>
            <h1 className='text-3xl font-bold'>Hello....</h1>
            <button onClick={()=>navigate("/register")} className='bg-blue-600 hover:bg-blue-700 hover:scale-105 cur text-slate-100 text-xl rounded-3xl w-30 h-10' >Register</button>
        </div>
    )
}

export default Homepage
