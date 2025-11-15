import React from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../configs/api.js'
import { useState } from 'react'
function Register() {
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const navigate = useNavigate()
    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/api/register', { email, password });
            window.alert(res.data.message);
            navigate('/');
        } catch (err) {
            window.alert(err.response?.data?.message || 'An error occurred');
        }
    };


    return (
        <div className='flex justify-center min-h-screen items-center flex-col px-4 bg-yellow-200'>
            <form onSubmit={handleRegister} className='bg-yellow-500 p-8 w-full max-w-md rounded-lg'>
                <h1 className='text-center text-2xl font-bold text-gray-800 mb-8'>Register</h1>
            <div className='flex  w-full mb-4'>
                <label htmlFor="email" className='w-1/4 p-1.5'>Email</label>
            <input type="email" placeholder='email' className='flex w-full p-1.5 rounded-md bg-amber-50'
            onChange={(e)=>setEmail(e.target.value)}/>
            </div>
            <div className='flex w-full mb-8'>
                <label htmlFor="password" className='w-1/4 p-1.5'>Password</label>
            <input type="password" placeholder='password' className='flex w-full p-1.5 rounded-md bg-amber-50'
            onChange={(e)=>setPassword(e.target.value)}/>
            </div>
            <div className='flex justify-center'>
                <button type='submit' className='w-2/4 max-w-md bg-yellow-200 hover:bg-yellow-300 hover:scale-105 rounded-3xl font-semibold p-2'>Submit</button>
            </div>
            </form>
        </div>
    )
}

export default Register
