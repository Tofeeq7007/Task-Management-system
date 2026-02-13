import { Link,  Router,  useNavigate, useRouter } from '@tanstack/react-router';

import { useForm, type SubmitHandler } from "react-hook-form"
import type { LoginFormData } from '../types';
import { login_manually } from '../api/taskApi';
import { API_BASE } from '../config';
import { toast } from 'react-toastify';
export default function Login() {

  const navigate = useNavigate()
  const router = useRouter()
  const {register, handleSubmit,formState:{errors,isSubmitting},setError} = useForm<LoginFormData>({defaultValues:{
    email:'',
    password:'',
  }})

  const onSubmit :SubmitHandler<LoginFormData> = async(data) => {
      try{
        const response = await login_manually(data);
        console.log("Success: ",response);
        toast.success("Login successful!");
        router.invalidate();
        navigate({to:'/dashboard'});
      }
      catch(error){
        console.log("Error: ",error);
        toast.error("Login failed. Please try again.");
        setError("root",{message:"Login failed. Please try again."})
      }
  }
  const handleGoogleLogin = ()=>{
    window.location.href = `${API_BASE}/api/v1/googlelogin`
  }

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

        {/* Forgot Password */}
        <div className="text-right mb-4">
          <a href="#" className="text-blue-500 hover:text-blue-400 transition text-xs font-semibold">
            Forgot password?
          </a>
        </div>
        
        {errors.root && <p className='text-red-500 pb-1 px-2 text-xs'>{errors.root.message}</p>}
        {/* Sign In Button */}
        <button
          type='submit'
          disabled={isSubmitting}
          className="w-full bg-linear-to-r from-blue-700 to-blue-900 hover:from-blue-600 hover:to-purple-300 text-white font-semibold py-2.5 rounded-lg transition duration-200 text-sm mb-4 shadow-lg hover:shadow-blue-900/50 transform hover:scale-105"
          >
          Sign in
        </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-slate-700"></div>
          <span className="text-slate-500 text-xs">Or continue</span>
          <div className="flex-1 h-px bg-slate-700"></div>
        </div>

        {/* Google Login */}
        <button onClick={handleGoogleLogin} className="w-full border border-slate-700 hover:border-slate-600 hover:bg-slate-800 hover:bg-opacity-50 text-slate-300 font-semibold py-2.5 rounded-lg transition flex items-center justify-center gap-2 text-sm mb-4 backdrop-blur">
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"></path>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"></path>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"></path>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"></path>
          </svg>
          Sign in with Google
        </button>

        {/* Sign Up */}
        <p className="text-center text-slate-400 text-xs">
          Don't have an account? <Link to={"/signup"} className="text-blue-500 font-semibold hover:text-blue-400">Sign Up</Link>
        </p>
      </div>


    </div>
  );
}