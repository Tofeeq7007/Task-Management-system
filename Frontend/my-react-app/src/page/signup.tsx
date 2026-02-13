import {  useNavigate } from '@tanstack/react-router';

import {  useForm, type SubmitHandler } from "react-hook-form"
import type { FormData } from '../types';
import {  signup_manually } from '../api/taskApi';
import { toast } from 'react-toastify';
export default function Login() {
  const navigate = useNavigate();
  const {register, handleSubmit,formState:{errors,isSubmitting},setError} = useForm<FormData>({defaultValues:{
    name:'',
    email:'',
    password:'',
  }})

  const onSubmit :SubmitHandler<FormData> = async(data:FormData) => {
      try{
        const response = await signup_manually(data);
        console.log("Success: ",response);
        navigate({to:'/dashboard'});
        toast.success("Signup Successfull")
      }
      catch(error){
        console.log("Error: ",error);
        toast.error("Signup Failed")
        setError("root",{message:"Login failed. Please try again."})
      }
  }
      // const handleGoogleLogin = ()=>{
      //   window.location.href = `${API_BASE}/api/v1/googlelogin`
      // }
    
  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-2">
      {/* Dark Background */}
      <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-slate-900 to-black"></div>

      {/* Login Container */}
      <div className="relative z-10 w-full max-w-md bg-slate-900 bg-opacity-70 backdrop-blur-2xl rounded-2xl shadow-2xl border border-slate-700 border-opacity-30 p-8">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8 justify-center">
          <img src="https://cdn-icons-png.flaticon.com/512/15369/15369359.png" className='w-20' alt="" />
        </div>

        {/* Welcome Section */}
        <h1 className="text-3xl font-bold text-slate-100 mb-1 text-center">Welcome Back!</h1>
        <p className="text-slate-400 text-sm mb-8 text-center">Enter your login details</p>

        <form onSubmit={handleSubmit(onSubmit)}>
        {/* Username */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-300 mb-2">
            Username
          </label>
          <input
            type="text"
            placeholder="Enter username"
            {...register('name',{
                required:"username is required",
                pattern:{value:/^[a-zA-Z0-9_]{3,20}$/, message:"Username must be 3-20 characters and can only contain letters, numbers, and underscores"}
            } )}
            className="w-full px-4 py-2.5 text-sm bg-slate-800 bg-opacity-60 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600 focus:ring-opacity-30 text-slate-100 placeholder-slate-500 transition backdrop-blur"
          />
          {errors.name && <p className='text-orange-500 pt-1 px-2 text-xs'>{errors.name.message}</p>}
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-300 mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter email"
            {...register('email', { 
              required: "email is required",
              pattern:{value:/^\S+@\S+$/i , message:"invalid email address"}
             })}
            className="w-full px-4 py-2.5 text-sm bg-slate-800 bg-opacity-60 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600 focus:ring-opacity-30 text-slate-100 placeholder-slate-500 transition backdrop-blur"
            />
            {errors.email && <p className='text-orange-500 pt-1 px-2 text-xs'>{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-300 mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter password"
           {...register('password', { 
              required: "password is required",
              pattern:{value:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, message:"Password must be at least 8 characters, include uppercase, lowercase, number & special character"}
            })}
            className="w-full px-4 py-2.5 text-sm bg-slate-800 bg-opacity-60 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600 focus:ring-opacity-30 text-slate-100 placeholder-slate-500 transition backdrop-blur"
            />
            {errors.password && <p className='text-orange-500 pt-1 px-2 text-xs'>{errors.password.message}</p>}
        </div>

        {errors.root && <p className='text-red-500 pb-1 px-2 text-xs'>{errors.root.message}</p>}
        {/* Sign In Button */}
        <button
          type='submit'
          disabled={isSubmitting}
          className="w-full bg-linear-to-r mt-6 from-blue-700 to-blue-900 hover:from-blue-600 hover:to-purple-300 text-white font-semibold py-2.5 rounded-lg transition duration-200 text-sm mb-4 shadow-lg hover:shadow-blue-900/50 transform hover:scale-105"
          >
          Sign in
        </button>
        </form>


      </div>


    </div>
  );
}





